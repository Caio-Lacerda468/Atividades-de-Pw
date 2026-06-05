const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// Configura o EJS como mecanismo de visualização (View Engine)
app.set('view engine', 'ejs');

// Rota principal
app.get('/', async (req, res) => {
    try {
        // Consome a API do Ron Swanson
        const response = await axios.get('https://ron-swanson-quotes.herokuapp.com/v2/quotes');
        
        // A API retorna um array, ex: ["Frase aqui"]
        const frase = response.data[0]; 

        // Renderiza a página index.ejs passando a frase como variável
        res.render('index', { frase: frase });
    } catch (error) {
        console.error('Erro ao buscar a frase:', error.message);
        res.render('index', { frase: 'Não foi possível carregar a mensagem do dia. Tente novamente mais tarde.' });
    }
});

// Inicializa o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});