const doacaoModel = require('../Models/doacaoModels');

const getAllDoacoes = async (req, res) => {
    try {
        const doacaos = await doacaoModel.getAll();
        return res.status(200).json(doacaos);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar doacaos', detalhe: error.message });
    }
};

const getDoacaoById = async (req, res) => {
    try {
        const { id } = req.params;
        const doacao = await doacaoModel.getById(id);

        if (!doacao) return res.status(404).json({ message: 'doacao não encontrada' });

        return res.status(200).json(doacao);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar a doacao', detalhe: error.message });
    }
};

const createDoacao = async (req, res) => {
    try {
        const { qtd_leite, data_registro, id_turma, id_usuario } = req.body;
        const novaDoacao = await doacaoModel.create(qtd_leite, data_registro, id_turma, id_usuario);
        return res.status(201).json(novaDoacao);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao criar doacao', detalhe: error.message });
    }
};

const updateDoacao = async (req, res) => {
    try {
        const { id } = req.params;
        const { qtd_leite, data_registro, id_turma, id_usuario } = req.body;
        const doacaoAtualizada = await doacaoModel.update(
            id,
            qtd_leite,
            data_registro,
            id_turma,
            id_usuario,
        );

        if (!doacaoAtualizada)
            return res.status(404).json({ message: 'doacao não encontrada para atualizar' });

        return res.status(200).json(doacaoAtualizada);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao atualizar doacao', detalhe: error.message });
    }
};

const removeDoacao = async (req, res) => {
    try {
        const { id } = req.params;
        const doacaoDeletada = await doacaoModel.remove(id);

        if (!doacaoDeletada)
            return res.status(404).json({ message: 'doacao não encontrada para deletar' });

        return res
            .status(200)
            .json({ message: 'doacao deletada com sucesso', doacao: doacaoDeletada });
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao deletar doacao', detalhe: error.message });
    }
};

const getDoacoesByAluno = async (req, res) => {
    try {
        const { alunoId } = req.params;
        const doacoes = await doacaoModel.getByAlunoId(alunoId);
        return res.status(200).json(doacoes);
    } catch (error) {
        return res
            .status(500)
            .json({ error: 'Erro ao buscar doações do aluno', detalhe: error.message });
    }
};

module.exports = {
    getAllDoacoes,
    getDoacaoById,
    createDoacao,
    updateDoacao,
    removeDoacao,
    getDoacoesByAluno,
};
