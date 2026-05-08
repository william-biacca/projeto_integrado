const usuarioModel = require('../Models/usuarioModels');

const getAllUsuarios = async (req, res) => {
    try {
        const usuarios = await usuarioModel.getAll();
        return res.status(200).json(usuarios);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar usuarios', detalhe: error.message });
    }
};

const getUsuarioById = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await usuarioModel.getById(id);

        if (!usuario) return res.status(404).json({ message: 'usuario não encontrada' });

        return res.status(200).json(usuario);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar a usuario', detalhe: error.message });
    }
};

const createUsuario = async (req, res) => {
    try {
        const { nome, email } = req.body;
        const novoUsuario = await usuarioModel.create(nome, email);
        return res.status(201).json(novoUsuario);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao criar usuario', detalhe: error.message });
    }
};

const updateUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email } = req.body;
        const usuarioAtualizado = await usuarioModel.update(id, nome, email);

        if (!usuarioAtualizado)
            return res.status(404).json({ message: 'usuario não encontrada para atualizar' });

        return res.status(200).json(usuarioAtualizado);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao atualizar usuario', detalhe: error.message });
    }
};

const removeUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const usuarioDeletado = await usuarioModel.remove(id);

        if (!usuarioDeletado)
            return res.status(404).json({ message: 'usuario não encontrada para deletar' });

        return res
            .status(200)
            .json({ message: 'usuario deletada com sucesso', usuario: usuarioDeletado });
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao deletar usuario', detalhe: error.message });
    }
};

module.exports = {
    getAllUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    removeUsuario,
};
