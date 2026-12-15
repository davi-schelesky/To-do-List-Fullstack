const jwt = require('jsonwebtoken')
const dotenv = require('dotenv').config()

//Verifica o token JWT para rotas privadas
async function authenticateToken(req, res, next) {
    const token = req.header['authorization'];

    if(!token) {
        res.status(403).json({message: 'Token não fornecido'});
    }

    jwt.verify(token, process.env.JWT_SECRET_KEY, (error, user) => {
        if(error) return res.status(403).json({message: 'Token inválido!'});

        req.user = user;
        next();
    });
}

module.exports = {
    authenticateToken,
}