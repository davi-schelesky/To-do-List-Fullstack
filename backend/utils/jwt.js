const jwt = require('jsonwebtoken')
const dotenv = require('dotenv').config()

async function generateToken(user) {
    try {
        //Gera o token JWT (insere as informações que estarão no payload do token, insere o segredo e informações adicionais)
        const token = await jwt.sign({ id: user.id, name: user.name, }, process.env.JWT_SECRET_KEY, { expiresIn: '24h' });
    
        return;
    } catch (error) {
        console.log(`Não foi possível gerar o token JWT. Erro: ${error}`);
        throw new Error('Não foi possível gerar o token JWT');
    }
}

module.exports = {
    generateToken,
}