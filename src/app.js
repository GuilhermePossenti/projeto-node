const express = require("express");
const app = express();

app.use(express.json());

let livros = [
    { id: 1, titulo: "Clean Code", autor: "Robert C. Martin", categoria: "Programação", ano: 2008 },
    { id: 2, titulo: "O Programador Pragmático", autor: "Andrew Hunt e David Thomas", categoria: "Programação", ano: 1999 },
    { id: 3, titulo: "Design Patterns", autor: "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides", categoria: "Programação", ano: 1994 },
    { id: 4, titulo: "1984", autor: "George Orwell", categoria: "Ficção", ano: 1949 },
    { id: 5, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", categoria: "Fantasia", ano: 1954 },
];

let autores = [
    { id: 1, nome: "Robert C. Martin", nacionalidade: "Americano", anoNascimento: 1952 },
    { id: 2, nome: "George Orwell", nacionalidade: "Britânico", anoNascimento: 1903 },
    { id: 3, nome: "J.R.R. Tolkien", nacionalidade: "Britânico", anoNascimento: 1892 },
];

app.get("/", (req, res) => {
    res.send(`
<h1>Biblioteca Online</h1>
<h2>Endpoints de Livros:</h2>
<ul>
    <li>GET /livros → lista todos os livros</li>
    <li>GET /livros/:id → busca livro por ID</li>
    <li>GET /livros/categoria/:categoria → busca livros por categoria</li>
    <li>POST /livros → adiciona um livro (JSON: {titulo, autor, categoria, ano})</li>
    <li>PUT /livros/:id → atualiza livro pelo ID</li>
    <li>DELETE /livros/:id → remove livro pelo ID</li>
</ul>
<h2>Endpoints de Autores:</h2>
<ul>
    <li>GET /autores → lista todos os autores</li>
    <li>GET /autores/:id → busca autor por ID</li>
    <li>POST /autores → adiciona um autor (JSON: {nome, nacionalidade, anoNascimento})</li>
    <li>PUT /autores/:id → atualiza autor pelo ID</li>
    <li>DELETE /autores/:id → remove autor pelo ID</li>
</ul>
`);
});


app.get("/livros", (req, res) => {
    res.status(200).json(livros); 
});

app.get("/livros/categoria/:categoria", (req, res) => {
    const categoria = req.params.categoria;
    const livrosPorCategoria = livros.filter(livro => 
        livro.categoria.toLowerCase() === categoria.toLowerCase()
    );
    
    if (livrosPorCategoria.length === 0) {
        return res.status(404).json({ 
            erro: "Nenhum livro encontrado nesta categoria",
            categoriaConsultada: categoria
        });
    }
    
    res.status(200).json({
        categoria: categoria,
        quantidade: livrosPorCategoria.length,
        livros: livrosPorCategoria
    });
});

app.get("/livros/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const livro = livros.find(livro => livro.id === id);
    if (!livro) {
        return res.status(404).json({ erro: "Livro não encontrado" }); 
    }
    res.status(200).json(livro); 
});

app.post("/livros", (req, res) => {
    const { titulo, autor, categoria, ano } = req.body;
    if (!titulo || !autor || !categoria || !ano) {
        return res.status(400).json({ erro: "Preencha todos os campos: titulo, autor, categoria, ano" }); 
    }
    const novoLivro = {
        id: livros.length > 0 ? Math.max(...livros.map(l => l.id)) + 1 : 1,
        titulo,
        autor,
        categoria,
        ano
    };
    livros.push(novoLivro);
    res.status(201).json({ mensagem: "Livro adicionado com sucesso", livro: novoLivro }); 
});

app.put("/livros/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { titulo, autor, categoria, ano } = req.body;
    const livro = livros.find(livro => livro.id === id);
    if (!livro) {
        return res.status(404).json({ erro: "Livro não encontrado" }); 
    }
    if (!titulo || !autor || !categoria || !ano) {
        return res.status(400).json({ erro: "Preencha todos os campos: titulo, autor, categoria, ano" }); 
    }
    livro.titulo = titulo;
    livro.autor = autor;
    livro.categoria = categoria;
    livro.ano = ano;
    res.status(200).json({ mensagem: "Livro atualizado com sucesso", livro }); 
});

app.delete("/livros/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = livros.findIndex(livro => livro.id === id);
    if (index === -1) {
        return res.status(404).json({ erro: "Livro não encontrado" }); 
    }
    const removido = livros.splice(index, 1);
    res.status(200).json({ mensagem: "Livro removido", livro: removido[0] });
});

// ========== ENDPOINTS DE AUTORES (NOVO RECURSO) ==========

app.get("/autores", (req, res) => {
    res.status(200).json(autores);
});

app.get("/autores/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const autor = autores.find(autor => autor.id === id);
    if (!autor) {
        return res.status(404).json({ erro: "Autor não encontrado" });
    }
    res.status(200).json(autor);
});

app.post("/autores", (req, res) => {
    const { nome, nacionalidade, anoNascimento } = req.body;
    if (!nome || !nacionalidade || !anoNascimento) {
        return res.status(400).json({ 
            erro: "Preencha todos os campos: nome, nacionalidade, anoNascimento" 
        });
    }
    const novoAutor = {
        id: autores.length > 0 ? Math.max(...autores.map(a => a.id)) + 1 : 1,
        nome,
        nacionalidade,
        anoNascimento
    };
    autores.push(novoAutor);
    res.status(201).json({ mensagem: "Autor adicionado com sucesso", autor: novoAutor });
});

app.put("/autores/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, nacionalidade, anoNascimento } = req.body;
    const autor = autores.find(autor => autor.id === id);
    if (!autor) {
        return res.status(404).json({ erro: "Autor não encontrado" });
    }
    if (!nome || !nacionalidade || !anoNascimento) {
        return res.status(400).json({ 
            erro: "Preencha todos os campos: nome, nacionalidade, anoNascimento" 
        });
    }
    autor.nome = nome;
    autor.nacionalidade = nacionalidade;
    autor.anoNascimento = anoNascimento;
    res.status(200).json({ mensagem: "Autor atualizado com sucesso", autor });
});

app.delete("/autores/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = autores.findIndex(autor => autor.id === id);
    if (index === -1) {
        return res.status(404).json({ erro: "Autor não encontrado" });
    }
    const removido = autores.splice(index, 1);
    res.status(200).json({ mensagem: "Autor removido", autor: removido[0] });
});

module.exports = app;