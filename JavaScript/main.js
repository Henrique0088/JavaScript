let frutas = ["Maça", "uva", "pera"]


console.log(frutas[0])
console.log(frutas[1])
console.log(frutas[2])
console.log(frutas[3])  

frutas.push("Banana")

console.log(frutas)

frutas.pop()
console.log(frutas)

let numeros = [10,20,30,40]

console.log(numeros.length)

let senha = "123.qwe"
console.log(senha.length)
if(senha.length < 8) {
    console.log("senha precisa de 8 caracter")
}

let nomes = ["Ana", "Ana", "Pedro", "Jõao"]
let nomesFiltrados = nomes.filter(nome => nome === "Ana")
console.log(nomesFiltrados)

let num = [1,2,3,4,5]
let dobroNumeros = num.map(numero => numero *2)
console.log(dobroNumeros)

let cores = ["Vermelho", "Preto", "Azul"]
cores.forEach(cor => {
    console.log("Cor: " + cor)
})
