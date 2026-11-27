
const filmes = [
    {
        nome: "Titanic",
        descricao: "Um romance a bordo de um navio.",
        data: "19/12/1997",
        genero: "Romance, Drama",
        nota: "7.9",
        imagem: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
    },
    {
        nome: "Avatar",
        descricao: "Uma aventura em outro planeta.",
        data: "18/12/2009",
        genero: "Ação, Ficção científica",
        nota: "7.9",
        imagem: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
    },
    {
        nome: "Vingadores: Ultimato",
        descricao: "Heróis lutam para salvar o universo.",
        data: "26/04/2019",
        genero: "Ação, Aventura",
        nota: "8.4",
        imagem: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg"
    },
    {
        nome: "Harry Potter",
        descricao: "Um jovem descobre ser um bruxo.",
        data: "16/11/2001",
        genero: "Fantasia, Aventura",
        nota: "7.6",
        imagem: "https://image.tmdb.org/t/p/original/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg"
    },
    {
        nome: "O Rei Leão",
        descricao: "Um leão luta para recuperar seu reino.",
        data: "24/06/1994",
        genero: "Animação, Aventura",
        nota: "8.5",
        imagem: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg"
    },
    {
        nome: "Frozen",
        descricao: "Duas irmãs vivem uma aventura congelante.",
        data: "27/11/2013",
        genero: "Animação, Musical",
        nota: "7.4",
        imagem: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"
    },
    {
        nome: "Jurassic Park",
        descricao: "Dinossauros voltam a viver.",
        data: "11/06/1993",
        genero: "Aventura, Ficção científica",
        nota: "8.2",
        imagem: "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg"
    },
    {
        nome: "Homem-Aranha",
        descricao: "Um jovem ganha poderes especiais.",
        data: "03/05/2002",
        genero: "Ação, Aventura",
        nota: "7.4",
        imagem: "https://image.tmdb.org/t/p/w500/gh4cZbhZxyTbgxQPxD0dOudNPTn.jpg"
    },
    {
        nome: "Procurando Nemo",
        descricao: "Um peixe procura seu filho perdido.",
        data: "30/05/2003",
        genero: "Animação, Aventura",
        nota: "8.2",
        imagem: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"
    },
    {
        nome: "Divertida Mente",
        descricao: "Emoções controlam a mente de uma menina.",
        data: "19/06/2015",
        genero: "Animação, Comédia",
        nota: "8.1",
        imagem: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg"
    }
];

const container = document.getElementById("series");
const pesquisa = document.getElementById("pesquisa");

// Mostrar filmes
function mostrar(lista) {
container.innerHTML = "";

lista.forEach(item => {
container.innerHTML += `
<div class="card">
<img src="${item.imagem}" alt="${item.nome}"
onerror="this.src='https://placehold.co/300x450?text=Filme'">

<h2>${item.nome}</h2>
p>${item.descricao}</p>
<p><b>Lançamento:</b> ${item.data}</p>
<p><b>Gênero:</b> ${item.genero}</p>
<p><b>Nota:</b> ⭐ ${item.nota}/10</p>
</div>
`;
 });
}

// Pesquisar filmes
pesquisa.addEventListener("input", function() {
 const texto = this.value.toLowerCase();

const resultado = filmes.filter(item =>
item.nome.toLowerCase().includes(texto)
);

mostrar(resultado);
});

mostrar(filmes);
