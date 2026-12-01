
const cliente = {
  id: 1,
  nome: "Carlos Oliveira",
  endereco: {
    rua: "Rua das Flores",
    numero: 245,
    cidade: "Valença"
  },
  interesses: ["Eletrônicos", "Livros", "Esportes"]
};

console.log(cliente.endereco.cidade)
console.log(cliente.interesses[0])

cliente.endereco.cidade = "Volta Redonda"
console.log("Nova cidade " + cliente.endereco.cidade)

console.log("Lista de interesses:");
for (const interesse of cliente.interesses) {
  console.log(`- ${interesse}`);
}
