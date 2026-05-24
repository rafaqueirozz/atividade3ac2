const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const alunoRouter = require('./routes/aluno');
app.use('/alunos', alunoRouter);

mongoose.connect('mongodb+srv://adminescola:escola123@testeaula.xong1jn.mongodb.net/escola?appName=Testeaula')
    .then(() => {
        app.listen(3000, () => {
            console.log('Conectado ao MongoDB');
            console.log('Servidor iniciado na porta 3000');
        });
    })
    .catch((err) => {
        console.log(err);
    });