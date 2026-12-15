const User = require('../models/User')
const bcrypt = require('bcrypt')
const utilsJwt = require('../utils/jwt.js')

async function registerUser(user) {
    //Verifica se o usuário existe
    const checkIfUserExists = await User.findOne({where: {email: user.email}});

    if (checkIfUserExists) {
        throw new Error('Este email já está em uso');
    }

    //Criptografia da senha do usuário
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(user.password, salt);

    const userWhoNeedsToBeCreated = {
        name: user.name,
        email: user.email,
        password: hashedPassword
    }

    try {
        //Cria o usuário no banco
        const createdUser = await User.create(userWhoNeedsToBeCreated);

        //Gera o token jwt do usuário
        await utilsJwt.generateToken(createdUser);

        return;

    } catch(error) {
        console.log(`Erro ao salvar usuário no banco ou gerar token JWT. Erro ${error}`);
        throw new Error(`Não foi possível registrar o usuário`);
    }
}

async function logarUser(email, password) {
    const user = await User.findOne({where: {email: email}});

    if(!user) {
        throw new Error("Email ou senha inválidos");
    }

    //Verifica se a senha que o usuário colocou está correta
    const passwordMatch = bcrypt.compareSync(password, user.password);
    if(!passwordMatch) {
        throw new Error("Email ou senha inválidos");
    }

    //Gera o novo token JWT do usuário que logou
    await utilsJwt.generateToken(user);

    return;
}

module.exports = {
    registerUser,
    logarUser
}