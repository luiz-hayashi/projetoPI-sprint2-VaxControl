// importa os bibliotecas necessários
const serialport = require('serialport');
const express = require('express');
const mysql = require('mysql2');

// constantes para configurações
const SERIAL_BAUD_RATE = 9600;
const SERVIDOR_PORTA = 3300;
const INTERVALO_MS = 5000;

// habilita ou desabilita a inserção de dados no banco de dados
const HABILITAR_OPERACAO_INSERIR = true;

// função para comunicação serial
const serial = async (
    valoresSensorAnalogico
) => {

    // conexão com o banco de dados MySQL
    let poolBancoDados = mysql.createPool(
        {
            host: 'localhost',
            user: 'root',
            password: 'senhasql123',
            database: 'VaxControl',
            port: 3306
        }
    ).promise();

    // lista as portas seriais disponíveis e procura pelo Arduino
    const portas = await serialport.SerialPort.list();
    const portaArduino = portas.find((porta) => porta.vendorId == 2341 && porta.productId == 43);
    if (!portaArduino) {
        throw new Error('O arduino não foi encontrado em nenhuma porta serial');
    }

    // configura a porta serial com o baud rate especificado
    const arduino = new serialport.SerialPort(
        {
            path: portaArduino.path,
            baudRate: SERIAL_BAUD_RATE
        }
    );

    // evento quando a porta serial é aberta
    arduino.on('open', () => {
        console.log(`A leitura do arduino foi iniciada na porta ${portaArduino.path} utilizando Baud Rate de ${SERIAL_BAUD_RATE}`);
    });

    // processa os dados recebidos do Arduino
    arduino.pipe(new serialport.ReadlineParser({ delimiter: '\r\n' })).on('data', async (data) => {
        //  console.log(data-19);
        const valores = data.split(';');
        const sensorAnalogico = parseFloat(valores[0]);

        // armazena os valores dos sensores nos arrays correspondentes
        valoresSensorAnalogico.push(sensorAnalogico);

        // insere os dados no banco de dados (se habilitado)
        if (HABILITAR_OPERACAO_INSERIR) {
            for (let i = 1; i <= 16; i++) {
                let numeroAleatorio = Math.random() + 0.4;
                let temperaturaInserida;
                if (i >= 5){
                    temperaturaInserida = (sensorAnalogico - 18) * numeroAleatorio;
                }
                else {
                    temperaturaInserida = (sensorAnalogico - 22) * numeroAleatorio;
                }
                if (temperaturaInserida < 2 || temperaturaInserida > 8) {
                    poolBancoDados.execute(
                        'INSERT INTO leitura (temperatura,id_sensor) VALUES (?,?)',
                        [temperaturaInserida, i],
                        console.log("Valores inseridos no banco: Sensor - ", i, "Valor - ", + ((temperaturaInserida).toFixed(2))),
                    )
                    let descricao = "Temperatura abaixo da margem segura."
                    if (temperaturaInserida< 2){
                        descricao = "Temperatura abaixo da margem segura"
                        console.log("IF DO ABAIXO", temperaturaInserida)
                    }
                    else{
                        descricao = "Temperatura acima da margem segura."
                        console.log("IF DO ACIMA", temperaturaInserida) 
                    }
                    poolBancoDados.execute(
                        `INSERT INTO alerta (descricao, id_sensor) VALUES (?,?)`,
                        [descricao, i])
                }
                else {
                    poolBancoDados.execute(
                        'INSERT INTO leitura (temperatura,id_sensor) VALUES (?,?)',
                        [temperaturaInserida, i],
                        console.log(temperaturaInserida)
                        )
                }
            }
            // este insert irá inserir os dados na tabela "medida"


        }

    });

    // evento para lidar com erros na comunicação serial
    arduino.on('error', (mensagem) => {
        console.error(`Erro no arduino (Mensagem: ${mensagem}`)
    });
}

// função para criar e configurar o servidor web
const servidor = (
    valoresSensorAnalogico
) => {
    const app = express();

    // configurações de requisição e resposta
    app.use((request, response, next) => {
        response.header('Access-Control-Allow-Origin', '*');
        response.header('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
        next();
    });

    // inicia o servidor na porta especificada
    app.listen(SERVIDOR_PORTA, () => {
        console.log(`API executada com sucesso na porta ${SERVIDOR_PORTA}`);
    });

    // define os endpoints da API para cada tipo de sensor
    app.get('/sensores/analogico', (_, response) => {
        return response.json(valoresSensorAnalogico);
    });
}

// função principal assíncrona para iniciar a comunicação serial e o servidor web
(async () => {
    // arrays para armazenar os valores dos sensores
    const valoresSensorAnalogico = [];

    // inicia a comunicação serial
    await serial(
        valoresSensorAnalogico
    );

    // inicia o servidor web
    servidor(
        valoresSensorAnalogico
    );
})();