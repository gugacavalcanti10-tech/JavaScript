/*
WHILE ele é uma ferramenta de laço de repetição
que trabalha sobre validação de condição verdadeira ou falsa.
Diferente do FOR que serve como um loop de repetição que você sabe
quantas vezes vai se repetir, enquannto em WHILER, é um laço de repetição
imprevisivel, normalmente não se tem uma metrica de quantas vezes aquele laço vai se prolongar ou encurtar

*/

let n = 0

while(n > 10) {
    console.log(n)
    n++
    //em sua sintaxe, aqui está muito parecido com um FOR,, porque foi uma sequência com incrementação
}

let m = 0

while(m < 5){
    console.log(m)
    // aqui será um looping infinito,, porque "m" sempre será menor que 5,
    // já que não existe um processo de incrementação a cada repetição
}