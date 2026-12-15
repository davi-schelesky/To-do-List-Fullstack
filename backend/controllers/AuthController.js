const AuthService = require('../services/AuthService')

async function register(req, res) {
    //Formatação e verificação dos dados enviados pelo usuário
    try {
        const { name, email, password, confirmPassword } = req.body;
    
        if(!name?.toString().trim() || !email?.toString().trim() || !password?.toString().trim() || !confirmPassword?.toString().trim()) {
            return res.status(400).json({message: 'É necessário preencher todos os campos'});
        }
    
        if(password.toString().trim().length < 8) {
            return res.status(400).json({message: 'A senha precisa ter no minímo 8 caracteres'});
        }
    
        if(password.toString().trim() !== confirmPassword.toString().trim()) {
            return res.status(400).json({message: 'A confirmação de senha deve ser igual a senha'});
        }
        
        await AuthService.registerUser({
            name: name.toString().trim(),
            email: email.toString().trim(),
            password: password.toString().trim(),
            confirmPassword: password.toString().trim()
        })

        res.status(201).json({message: 'Conta criada com sucesso!', });
    } catch(error) {
        res.status(500).json({message: error.message});
    }
}

async function login(req, res) {
    let { email, password } = req.body;

    if(!email?.toString().trim() || !password?.toString().trim()) {
        return res.status(400).json({message: 'É necessário preencher todos os campos'});
    }

    email = email.toString().trim();
    password = password.toString().trim();

    try {
        await AuthService.logarUser(email, password);

        res.status(200).json({message: 'Login realizado com sucesso'});
    } catch(error) {
        res.status(500).json({message: error.message});
    }
}

module.exports = {
    register,
    login
}