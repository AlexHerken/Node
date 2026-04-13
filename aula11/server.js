const express = require('express'); // Importa o framework Express para criar o servidor web
const app = express(); // Cria uma instância do Express para configurar o servidor
const routes = require('./routes'); // Importa as rotas definidas em um arquivo separado (routes.js)
const path = require('path'); // Importa o módulo 'path' para lidar com caminhos de arquivos e diretórios

app.use(express.urlencoded({ extended: true })); // Middleware para processar dados de formulários

app.set('views', path.resolve(__dirname, 'src', 'views')); // Configura o diretório onde estão as views (arquivos EJS)
app.set('view engine', 'ejs'); // Configura o EJS como mecanismo de template para renderizar as views

app.use(routes); // Configura as rotas da aplicação

app.listen(3000, () => { // Inicia o servidor na porta 3000
    console.log('Servidor rodando na porta 3000');
    console.log('Acesse http://localhost:3000 para ver a aplicação');
});

