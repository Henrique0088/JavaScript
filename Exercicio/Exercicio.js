


let numeros = [1,2,3,4,5,6]
let numerosFiltrados = numeros.filter(numeros => numeros %2===0)
console.log(numerosFiltrados)

let valores = [5, 12, 8 ,20 ,3 ,15]
valores.forEach(v =>  {
    if(v >10) {
     console.log(v)
    }  
})

let nomes = ["Ana", "João", "Gabriel", "Lu"]


let lista = [0, 1,0,3,5,0,7]
let listarFiltrar = lista.filter(lista => lista != 0)
console.log(listarFiltrar)

let paises = ["Brasil", "Argentina", "chile"]

paises.pop()
console.log(paises)

let senha = "123.qwe"
if(senha,length <8) {
    console.log("Senha deve conter 8 caracter") 
} else {
    console.log("Senha Valida")
}
