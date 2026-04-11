
CREATE DATABASE gerenciamento_ti;
USE gerenciamento_ti;


CREATE TABLE Cliente (
    idCliente INT PRIMARY KEY,
    nome VARCHAR(100),
    cpf VARCHAR(14)
);


CREATE TABLE Equipamento (
    idEquipamento INT PRIMARY KEY,
    nome_equipamento VARCHAR(100),
    marca VARCHAR(50)
);


CREATE TABLE OrdemServico (
    idOrdemServico INT PRIMARY KEY,
    data_abertura DATE,
    estado VARCHAR(20), -- 'Aberta' ou 'Finalizada'
    prioridade VARCHAR(20),
    idCliente INT,
    idEquipamento INT,
    FOREIGN KEY (idCliente) REFERENCES Cliente(idCliente),
    FOREIGN KEY (idEquipamento) REFERENCES Equipamento(idEquipamento)
);


CREATE TABLE Servico (
    idServico INT PRIMARY KEY,
    idOrdemServico INT,
    descricao_servico VARCHAR(200),
    quantidade INT,
    valor_unitario DECIMAL(10,2),
    FOREIGN KEY (idOrdemServico) REFERENCES OrdemServico(idOrdemServico)
);

INSERT INTO Cliente VALUES (1, 'João Silva', '111.222.333-44');
INSERT INTO Equipamento VALUES (1, 'Notebook Dell', 'Dell');
INSERT INTO OrdemServico VALUES (101, '2026-03-20', 'Aberta', 'Alta', 1, 1);
INSERT INTO OrdemServico VALUES (102, '2026-03-21', 'Aberta', 'Baixa', 1, 1);
INSERT INTO Servico VALUES (1, 101, 'Formatação', 1, 150.00);
INSERT INTO Servico VALUES (2, 101, 'Limpeza', 1, 80.00);