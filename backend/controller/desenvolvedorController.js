const desenvolvedorService = require('../service/desenvolvedorService');

class DesenvolvedorController {
    async registrar(req, res) {
        try {
            const { login, senha } = req.body;
            if (!login || !senha) return res.status(400).json({ erro: 'Login e senha são obrigatórios' });

            const resultado = await desenvolvedorService.registrar(login, senha);
            res.status(201).json(resultado);
        } catch (erro) {
            res.status(400).json({ erro: erro.message });
        }
    }

    async login(req, res) {
        try {
            const { login, senha } = req.body;
            if (!login || !senha) return res.status(400).json({ erro: 'Login e senha são obrigatórios' });

            const resultado = await desenvolvedorService.login(login, senha);
            res.status(200).json(resultado);
        } catch (erro) {
            res.status(401).json({ erro: erro.message });
        }
    }
}
module.exports = new DesenvolvedorController();