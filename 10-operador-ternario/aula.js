// operadores ternarios

let num= 10
let num2 = 5
res = (!(num%2) ? "par" : "impar")
ress = (!(num%2) ? "par" : "impar")

/*
Acontece como se fosse uma abreviação do if else... Primeiro ele faz como se fosse uma pergunta
"a variavel num é divisivel por 2? (primeira resposta é o true e a segunda é o false"

*/

console.log(res) 
console.log(ress)
//0 - false
//1 - true

// Nesse caso, negamos a operação, para que 0 seja o resto da divisão, enquanto 1 significa
//que existe uma sobra, e que não é divisor sem sobra
