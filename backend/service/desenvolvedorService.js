const bcrypt = require('bcrypt');
const desenvolvedorRepository = require('../repository/desenvolvedorRepository');

class DesenvolvedorService {
    async registrar(login, senha) {
        const usuarioExistente = await desenvolvedorRepository.buscarPorLogin(login);
        if (usuarioExistente) {
            throw new Error('Login já está em uso.');
        }

        const saltRounds = 10;
        const senhaCriptografada = await bcrypt.hash(senha, saltRounds);

        await desenvolvedorRepository.criar(login, senhaCriptografada);
        return { mensagem: 'Usuário registrado com sucesso!' };
    }

    async login(login, senhaDigitada) {
        const usuario = await desenvolvedorRepository.buscarPorLogin(login);
        if (!usuario) {
            throw new Error('Usuário não encontrado.');
        }

        const senhaValida = await bcrypt.compare(senhaDigitada, usuario.senha);
        if (!senhaValida) {
            throw new Error('Senha inválida.');
        }

        return { mensagem: 'Login realizado com sucesso!' };
    }
}
module.exports = new DesenvolvedorService();