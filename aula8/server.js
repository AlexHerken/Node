const express = require('express');
const app = express();

app.use(
    express.urlencoded({extended: true }));



app.get('/', (req, res) => {
    res.send (`
        <form action="/submit" method="POST">
            Nome Cliente: <input type="text" name="name" placeholder="Digite seu nome"><br>
            Outro Campo: <input type="text" name="outroCampo" placeholder="Digite outro campo"><br>
            <button type="submit">Enviar</button>
        </form>
    `);
});      

app.post('/submit', (req, res) => {
    console.log(req.body); // Exibe os dados do formulário no console
    res.send(`Olá, ${req.body.name || 'visitante'}!`);
});

app.get(['/testes', '/testes/:idUsuario', '/testes/:idUsuario/:parametro'], (req, res) => {
  console.log(req.params); // Exibe os parâmetros de rota
  console.log(req.query); // Exibe os parâmetros de consulta (query parameters)
    res.send(req.params); // Envia os parâmetros de rota como resposta
});

// app.get('/contato', (req, res) => {
//     res.send('Página de contato');
// });

app.listen(3000, () => {
    console.log('Acessar http://localhost:3000');
    console.log('Servidor rodando na porta 3000');
});

