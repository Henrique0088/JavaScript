// 1. Criação do objeto produto
const produto = {
  id: 101,
  nome: "Teclado",
  preco: 150,
  estoque: 8,
  categoria: "Periféricos"
};

const valorEstoque = produto.estoque * produto.preco;
console.log(valorEstoque)

console.log("Teclado R$: " + produto.preco + " -Estoque: " + produto.estoque)

const produtoAtualizado = {
    ...produto,
    estoque: 6
}

console.log(produto)
console.log(produtoAtualizado)

if(produto.estoque == 0) {
    console.log("Produto esgotado")
} else {
    console.log("Produto disponível")
}

