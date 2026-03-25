const db = require('../config/db');

class DesenvolvedorRepository {
    async criar(login, senha) {
        const query = 'INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)';
        const [result] = await db.execute(query, [login, senha]);
        return result.insertId;
    }

    async buscarPorLogin(login) {
        const query = 'SELECT * FROM desenvolvedor WHERE login = ?';
        const [rows] = await db.execute(query, [login]);
        return rows[0];
    }
}
module.exports = new DesenvolvedorRepository();