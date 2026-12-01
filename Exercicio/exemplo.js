let usuario = {
    nome: "Vitor Hugo",
    idade: 28,
    email: "vitor@emaill.com"
}

console.log(usuario.nome)
console.log(usuario.idade)

let livros = [
    { titulo: "Jose", autor: "Juan", ano: "2020"},
    { titulo: "Pele", autor: "mark", ano: "2022"},
    { titulo: "neymar jr", autor: "neymar pai", ano: "1998"}
]

console.log(livros[0]. titulo);

livros.forEach(livro => console.log(livro.titulo));

let recentes = livros.filter(livro => livro.ano > 2010);
console.log(recentes);

 const produtos = [
    {id: 1, nome: "Mouse", preco: 80},
    {id: 2, nome: "Teclado", preco: 150},
    {id: 3, nome: "Monitor", preco: 900}
 ];

 const produtosEncotrado = produtos.find(produto => produto.id == 2);

 console.log(produtosEncotrado);

 const resultado = produtos.find(produto => produto.id == 99);

 if(resultado !== undefined) {
    console.log(resultado.nome);
 } else {
    console.log("Produto não encontrado");
 }

 const produto = {
    id: 1,
    nome: "Mouse",
    preco: 80
 };

 const produtoAtualizado = {
    ...produto,
    preco: 70
 };

 console.log(produto);
 console.log(produtoAtualizado)

 const exemplo = {
    preco: 70,
    ...produto
 };

 console.log(exemplo.preco)

 const nomes = ["Ana", "Carlos"];
 const novosNomes = [...nomes, "Mariana"];

 console.log(nomes);
 console.log(novosNomes);
