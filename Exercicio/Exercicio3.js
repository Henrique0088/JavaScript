const produtos = [
  { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
  { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
  { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
  { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
  { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
  { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
  { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
  { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
  { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
  { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];

console.log(produtos[0].nome)
console.log(produtos[2].preco)
console.log(produtos.length)

produtos.forEach(produto => {
})

const listarAcessorio = produtos.filter(produtos => produtos.categoria === "Acessorios")
console.log(listarAcessorio)

const listarFiltrar = produtos.filter(produtos =>  produtos.preco  <= 100)
console.log(listarFiltrar)

const listarEstoque = produtos.filter(produtos => produtos.estoque >= 0 )
console.log(listarEstoque)

const listarAtivoEEstoque = produtos.filter(produto => produtos.ativo === true && produtos.estoque >= 0)
console.log(listarAtivoEEstoque)

/// Atividade 4
const produtosEncotrado = produtos.find(produtos => produtos.id === 3);
console.log(produtosEncotrado)

if(produtosEncotrado === undefined) {
    console.log("produto não encontrado")
}

/// Atividade 5

const nomesProdutos = produtos.map(produto => produto.nome)
const resumosProdutos =
    produtos.map(produto => (
        {
         id: produto.id,
         nome: produto.nome,
         preco: produto.preco
        } 
    ))

    console.log(resumosProdutos)

  /// Atividade 6
  
  const produtoEncontrado = produtos.find(produtos => produtos.id === 2)
