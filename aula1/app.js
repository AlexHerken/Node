// const mod1 = require('./mod1'); // importa apenas a função falaNome do módulo mod1
// const falaNome = mod1.falaNome; // atribui a função falaNome do módulo mod1 à variável falaNome

// const {nome, sobrenome, falaNome} = require('./mod1'); // importa as variáveis nome, sobrenome e a função falaNome do módulo mod1

// console.log(falaNome());// chama a função falaNome e imprime o resultado no console
const path = require('path'); // importa o módulo path do Node.js para manipulação de caminhos de arquivos
const axios = require('axios'); // importa o módulo axios para fazer requisições HTTP
const {Pessoa} = require('./mod1'); // importa a classe Pessoa do módulo mod1

axios.get(); // faz uma requisição GET usando o módulo axios

const p1 = new Pessoa('Alex');

