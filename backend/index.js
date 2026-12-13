require('dotenv').config()
const express = require('express')
const cors = require('cors');

const app = express();

// Conexão com DB e models
const conn = require('./config/conn');


//Routes
const authRoutes = require('./routes/authRoutes');

//Configurações do express e do app
app.use(cors());
app.use(express.urlencoded({
    extended: true
}))
app.use(express.json());


//Direcionameto das rotas
app.use('/', authRoutes);

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.status(200).json({message: 'Hello world do backend!'});
})


conn.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`Server rodando na porta ${PORT}!`);
    })
}).catch(error => {
    console.log(`Erro ao rodar servidor. Erro: ${error}`);
})