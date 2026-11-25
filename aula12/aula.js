/* 
Spread é uma sintaxe que trabalha com a implementação de arrays, seja para expandir,,
espalhar, as propriedades de um objeto ou os valores passados como argumennto de uma funnção

*/

let seq = [1,2,3,4,5] // criando um array
let seq2 = [6,7,8,9]
let seq3 = [5,6,7,11,15]
let copia = [seq3] 
console.log(copia) // aqui vai copiar a seq3
console.log(seq) // vai me mostrar como um array
console.log(...seq) // vai me mostrar os valores do array, em uma ordem, nnão array


//Ele também tem a funão de unir array diferenntes

let res = [...seq, ...seq2]
console.log(res) // [1...9]

let res2 = [...res , seq3]
console.log(res2)
/*
Nesse contexto vai ser diferente, porque algunns elemenntos desses dois arrays 
são iguais, logo eles não se repetem, e apenas adicionam aqueles elementos que são diferentes
*/


//Essa sintaxe também pode ser aplicada em objetos

let pessoa = {
    nome: "Bruno",
    idade: 20
};

let usuario = {
    ...pessoa,
    profissao: "Programador"
};

console.log(usuario);

//Usada em funções, como na hora de avaliar o maior e menor valor de um array
let numeros = [10, 50, 30, 80];

console.log(Math.max(...numeros)); // 80
console.log(Math.min(...numeros)); // 10

//Nesse caso essa sintaxe, em uma situação coma anterior, permiti expanndir os valores que compõem
// o array, e assim permitir com que eles sejam comparados individualmente.

