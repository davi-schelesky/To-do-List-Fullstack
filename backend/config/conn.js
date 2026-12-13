const { Sequelize } = require('sequelize')

const sequelize = new Sequelize({
    host: 'localhost',
    dialect: 'sqlite',
    storage: './storage/database.sqlite',
    logging: false
})

try {
    sequelize.authenticate();
    console.log("Conectado com sucesso ao banco de dados!");
} catch (error) {
    console.log(`Erro ao conectar com o banco de dados. Erro: ${error}`);
}

module.exports = sequelize;