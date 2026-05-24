const AlunoModel = require('../models/aluno');

// 1. Exibir todos os alunos
exports.obterTodos = async (req, res) => {
    try {
        const alunos = await AlunoModel.find();
        res.json(alunos);
    } catch (error) {
        res.status(400).json({
            message: 'Erro ao obter alunos',
            error: error.message
        });
    }
};


exports.obterPorRa = async (req, res) => {
    const ra = req.params.ra;
    try {
        const aluno = await AlunoModel.findOne({ ra: ra });
        if (!aluno) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        res.json(aluno);
    } catch (error) {
        res.status(400).json({
            message: 'Erro ao obter aluno',
            error: error.message
        });
    }
};


exports.obterDisciplinas = async (req, res) => {
    const ra = req.params.ra;
    try {
        const aluno = await AlunoModel.findOne({ ra: ra });
        if (!aluno) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        res.json(aluno.disciplinas);
    } catch (error) {
        res.status(400).json({
            message: 'Erro ao obter disciplinas',
            error: error.message
        });
    }
};


exports.atualizar = async (req, res) => {
    const ra = req.params.ra;
    const dados = req.body;
    try {
        const resultado = await AlunoModel.findOneAndUpdate(
            { ra: ra },
            dados
        );
        if (!resultado) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        res.json({ message: 'Aluno atualizado com sucesso' });
    } catch (error) {
        res.status(400).json({
            message: 'Erro ao atualizar aluno',
            error: error.message
        });
    }
};