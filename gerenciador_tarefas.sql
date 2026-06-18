create database gerenciador_tarefas;

USE gerenciador_tarefas;

create table tarefa (
id int auto_increment PRIMARY KEY,
titulo VARCHAR(100) NOT NULL,
descricao TEXT,
status VARCHAR(20) NOT NULL DEFAULT 'pendente',
data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);