const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

pool.getConnection()
    .then(() => console.log('Banco de dados conectado com sucesso!'))
    .catch((err) => console.error('Erro ao conectar no banco:', err));

module.exports = pool;