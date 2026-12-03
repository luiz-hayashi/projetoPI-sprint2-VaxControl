CREATE DATABASE VaxControl;
USE VaxControl;



CREATE TABLE empresa(
id INT PRIMARY KEY AUTO_INCREMENT,
razao_social VARCHAR(45),
cnpj CHAR(14) UNIQUE,
endereco VARCHAR(100),
codigo_ativacao CHAR(6) UNIQUE
);

CREATE TABLE usuario (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(45),
email VARCHAR(45) UNIQUE, 
senha VARCHAR(45),
id_empresa INT,
	CONSTRAINT fk_empresa_usuario FOREIGN KEY (id_empresa) REFERENCES empresa(id)
);

CREATE TABLE camara (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(45),
id_empresa INT,
	CONSTRAINT fk_empresa_camara FOREIGN KEY (id_empresa) REFERENCES empresa(id)
);

CREATE TABLE sensor (
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(45),
situacao VARCHAR(20),
id_camara INT,
	CONSTRAINT fk_camara FOREIGN KEY (id_camara) REFERENCES camara(id)
);

CREATE TABLE leitura (
id INT PRIMARY KEY AUTO_INCREMENT,
temperatura FLOAT,
momento DATETIME DEFAULT CURRENT_TIMESTAMP,
id_sensor INT,
	CONSTRAINT fk_camara_leitura FOREIGN KEY (id_sensor) REFERENCES sensor(id)
);

CREATE TABLE alerta (
id INT PRIMARY KEY AUTO_INCREMENT,
descricao VARCHAR (50),
id_sensor INT,
id_leitura  INT,
	CONSTRAINT fk_alerta_sensor FOREIGN KEY (id_sensor) REFERENCES sensor(id),
	CONSTRAINT fk_alerta_leitura FOREIGN KEY (id_leitura) REFERENCES leitura(id)
);

INSERT INTO empresa (razao_social, cnpj, codigo_ativacao, endereco) VALUES
('Merck Sharp & Dohme Farmacêutica Ltda.', '03560974000118', 'B1C2A3', 'Av. Dr. Chucri Zaidan, 296 - São Paulo/SP'),
('Farmacêutica Vacinas Brasil Ltda', 01987652301, 'A1B2C3', 'Av. Paulista, 1000 - São Paulo/SP'),
('Laboratório Saúde & Vida S.A.', 98765432100, 'C1B2A3', 'Rua das Flores, 500 - Rio de Janeiro/RJ');

INSERT INTO usuario (nome, email, senha, id_empresa) VALUES
('Brian Duran', 'brian.duran@msd.com', 'senha789', 3),
('Carlos Silva', 'carlos.silva@farmavacina.com', 'senha123', 1),
('Ana Souza', 'ana.souza@saudevida.com', 'senha456', 2);

INSERT INTO camara (nome, id_empresa) VALUES 
('Câmara A', 1),
('Câmara B', 1),
('Câmara C', 1),
('Câmara D', 1);

INSERT INTO sensor (nome, situacao, id_camara) VALUES 
('Sensor01-A', 'Ativo', 1),
('Sensor02-A', 'Ativo', 1),
('Sensor03-A', 'Ativo', 1),
('Sensor04-A', 'Inativo', 1),
('Sensor01-B', 'Ativo', 2),
('Sensor02-B', 'Ativo', 2),
('Sensor03-B', 'Ativo', 2),
('Sensor04-B', 'Inativo', 2),
('Sensor01-C', 'Ativo', 3),
('Sensor02-C', 'Ativo', 3),
('Sensor03-C', 'Ativo', 3),
('Sensor04-C', 'Inativo', 3),
('Sensor01-D', 'Ativo', 4),
('Sensor02-D', 'Ativo', 4),
('Sensor03-D', 'Ativo', 4),
('Sensor04-D', 'Inativo', 4);

INSERT INTO leitura (temperatura, id_sensor) VALUES
(8, 2);

INSERT INTO leitura (temperatura, id_sensor) VALUES
-- Sensor 1: Sensor01-A
(4.5, 1),
(5.2, 1),
(3.8, 1),
(6.1, 1),
(1.5, 1),
(4.9, 1),
(NULL, 1),
(NULL, 1),
(NULL, 1),


-- Sensor 2: Sensor02-A
(3.2, 2),
(4.7, 2),
(5.5, 2),
(6.3, 2),
(7.1, 2),
(8.5, 2),

-- Sensor 3: Sensor03-A
(4.1, 3),
(3.7, 3),
(5.8, 3),
(6.5, 3),
(2.4, 3),
(1.8, 3),

-- Sensor 4: Sensor04-A
(5.0, 4),
(4.3, 4),
(6.2, 4),
(7.4, 4),
(8.7, 4),
(5.6, 4);


-- Adicionando os Sensores das câmaras B, C e D 
INSERT INTO leitura (temperatura, id_sensor) VALUES
(5.3, 5),
(7.4, 10),
(3.4, 15);

SELECT temperatura AS 'Temperatura',  DATE_FORMAT(momento, '%d/%m/%Y %H:%i:%s') AS 'Data e hora da leitura', 
s.nome AS 'Identificação do sensor', c.nome AS 'Identificação da câmara',
e.razao_social AS 'Empresa '
FROM leitura AS l
INNER JOIN sensor AS s ON l.id_sensor = s.id
INNER JOIN camara AS c ON c.id = s.id_camara
INNER JOIN empresa AS e ON e.id = c.id_empresa;


SELECT * FROM usuario;
SELECT*FROM empresa e JOIN usuario u ON e.id = u.id_empresa;

SELECT * FROM camara c JOIN empresa e ON e.id = c.id_empresa;

SELECT * FROM camara c 
JOIN sensor s ON c.id = s.id_camara
WHERE id_empresa = 1 ORDER BY c.nome;



SELECT 
c.nome,
COUNT(*) 
FROM camara c
JOIN sensor s ON c.id = s.id_camara
WHERE id_empresa = 1
GROUP BY c.nome 
ORDER BY c.nome;



SELECT
s.id,
s.nome AS sensor,
situacao,
c.nome AS camara
FROM
sensor s
JOIN camara c ON s.id_camara = c.id
WHERE id_empresa = 1;



SELECT 
IFNULL(temperatura, 'Inativo') AS temperatura, 
c.nome AS camara, 
s.nome AS sensor, 
DATE_FORMAT(l.momento, '%d/%m/%Y') AS dataMomento, 
DATE_FORMAT(l.momento, '%H:%i') AS horario,
CASE WHEN temperatura < 2 THEN 'Temperatura abaixo da margem segura'
WHEN temperatura > 8 THEN 'Temperatura acima da margem segura'
ELSE 'Sensor mudou para status "Inativo"' END AS descricao
FROM leitura l 
LEFT JOIN sensor s ON l.id_sensor = s.id 
LEFT JOIN camara c ON s.id_camara = c.id
WHERE (temperatura IS NULL OR temperatura NOT BETWEEN 2 AND 8) AND id_empresa = 1
ORDER BY l.momento DESC;



SELECT
s.nome AS nomeSensor,
c.nome AS nomeCamara,
IFNULL(temperatura, 'Não consta') AS temperatura,
situacao,
DATE_FORMAT(momento, '%d/%m/%Y - %h:%i') momento
FROM leitura l
LEFT JOIN sensor s ON s.id = l.id_sensor
LEFT JOIN camara c ON s.id_camara = c.id
WHERE s.nome = 'Sensor01-A' AND id_empresa = 1
ORDER BY l.momento DESC;



SELECT 
    s.nome AS nomeSensor, 
    c.nome AS nomeCamara, 
    IFNULL(l.temperatura, 'Não consta') AS temperatura, 
    IFNULL(situacao, 'Inativo') AS situacao, 
    IFNULL(DATE_FORMAT(l.momento, '%d/%m/%Y - %H:%i'), 'Sem data') AS momento 
FROM sensor s
LEFT JOIN camara c ON s.id_camara = c.id
LEFT JOIN leitura l ON s.id = l.id_sensor
WHERE s.nome = 'Sensor01-A' AND TIMESTAMPDIFF(HOUR, l.momento, NOW()) <= 90
ORDER BY l.momento DESC;


SELECT 
c.nome AS camara,
COUNT(s.id) AS qtdSensores,
COUNT(CASE WHEN s.situacao = 'Ativo' THEN 1 END) AS qtdAtivos,
COUNT(CASE WHEN s.situacao = 'Inativo' THEN 1 END) AS qtdInativos
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
WHERE c.id_empresa = 1 AND c.nome = 'Câmara A'
GROUP BY c.id, c.nome
ORDER BY c.nome;


SELECT
s.nome AS nomeSensor,
IFNULL(temperatura, 'Não consta') AS temperatura,
situacao,
DATE_FORMAT(momento, '%d/%m/%Y - %h:%i') momento
FROM leitura l
LEFT JOIN sensor s ON s.id = l.id_sensor
LEFT JOIN camara c ON s.id_camara = c.id
WHERE c.nome = 'Câmara A' AND id_empresa = 1
ORDER BY l.momento DESC;

CREATE VIEW vw_dados_sensores AS
SELECT
    s.id,
    s.nome AS sensor,
    s.situacao,
    c.nome AS camara,
    e.razao_social AS empresa
FROM sensor s
INNER JOIN camara c
ON s.id_camara = c.id
INNER JOIN empresa e
ON c.id_empresa = e.id;

CREATE VIEW vw_historico_sensores AS
SELECT
    l.id,
    l.temperatura,
    l.momento,
    s.nome AS sensor,
    c.nome AS camara
FROM leitura l
JOIN sensor s
ON l.id_sensor = s.id
JOIN camara c
ON s.id_camara = c.id;

SELECT * FROM vw_dados_sensores;
SELECT * FROM vw_historico_sensores;

INSERT INTO alerta (descricao, id_sensor, id_leitura) VALUES
('Temperatura abaixo da margem segura (1.5°C)', 1, 5),
('Sensor mudou para status "Inativo"', 1, 7),
('Sensor mudou para status "Inativo"', 1, 8),
('Sensor mudou para status "Inativo"', 1, 9),
('Temperatura acima da margem segura (8.5°C)', 2, 15),
('Temperatura abaixo da margem segura (1.8°C)', 3, 21),
('Temperatura acima da margem segura (8.7°C)', 4, 26);

INSERT INTO alerta (descricao, id_sensor, id_leitura) VALUES
('Sensor mudou para status "Inativo"', 1, 8);

SELECT 
c.id AS idCamara,
c.nome AS camara,
COUNT(DISTINCT a.id) AS qtdAlertas,
COUNT(DISTINCT CASE WHEN s.situacao = 'Inativo' THEN s.id END) AS sensoresInativos
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
LEFT JOIN alerta a ON s.id = a.id_sensor
WHERE c.id_empresa = 1
GROUP BY c.id, c.nome
LIMIT 1;

SELECT 
COUNT(DISTINCT c.id) AS qtdCamaras,
COUNT(DISTINCT s.id) AS qtdSensores,
COUNT(DISTINCT CASE WHEN s.situacao = 'Ativo' THEN s.id END) AS qtdAtivos,
COUNT(DISTINCT CASE WHEN s.situacao = 'Inativo' THEN s.id END) AS qtdInativos
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
WHERE c.id_empresa = 1;



SELECT 
c.nome AS camara,
COUNT(DISTINCT a.id) AS qtdAlertas
FROM camara c
LEFT JOIN sensor s ON c.id = s.id_camara
LEFT JOIN alerta a ON s.id = a.id_sensor
WHERE c.id_empresa = 1
GROUP BY c.id, c.nome
ORDER BY c.nome ASC;








SELECT 
    s.nome AS nomeSensor,
    c.nome AS nomeCamara,
    s.situacao,
    IFNULL(l.temperatura, 'Não consta') AS temperatura,
    IFNULL(DATE_FORMAT(l.momento, '%d/%m/%Y - %H:%i'), 'Não consta') AS momento
FROM sensor s
INNER JOIN camara c ON s.id_camara = c.id
LEFT JOIN leitura l ON s.id = l.id_sensor
WHERE s.nome = 'Sensor02-A' AND c.id_empresa = 1
ORDER BY l.momento DESC LIMIT 6

