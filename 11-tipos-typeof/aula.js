/*
JavaScript tem tipagem dinâmica, onde as variaveis não precisam ter seu tipo declarado
e isso em aplicações grandes pode acarretar erros, por isso que existe uma anotação capaz de 
aferir que tipo é o valor daquela variavel 
*/

let v1 = 10
let v2 = "10"
let v3 = v1===v2 
let v4 = {nome: "Bruno"}
// se eu pedir para o console printar esses valores, alguns deles vão omitir inforrmações
// por exemplo, se eu for rodar o v1 e o v2, eles vão parecer ser a mesma coisa, mas são de tipos diferentes

console.log("Valor: " +  v1 + "- Tipo: " + typeof(v1))
console.log("Valor: " +  v2 + "- Tipo: " + typeof(v2))
console.log("Valor: " +  v3 + "- Tipo: " + typeof(v3))
console.log("Valor: " +  v4 + "- Tipo: " + typeof(v4))

//Assim é possivel rodar a variavel e mesmo assim saber de que tipo ela pertence