exports.paginaInicial = (req, res) => {
    res.send (`
        <form action="/submit" method="POST">
            Nome Cliente: <input type="text" name="name" placeholder="Digite seu nome"><br>
            Outro Campo: <input type="text" name="outroCampo" placeholder="Digite outro campo"><br>
            <button type="submit">Enviar</button>
        </form>
    `);
}

exports.trataPost = (req, res) => {
    res.send('Ei, sou sua nova rota de POST');
}

