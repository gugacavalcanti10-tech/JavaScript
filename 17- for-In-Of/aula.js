/*
O for ele pode ser representado ser presentado de duas maneiras diferentes, são elas:
for in: quando a gente quer percorrer a posição de elementos dentro de uma array
for of: quuando a gente quer devolver o valor daquele elemento detro do array

Na maioria das vezes, quando for percorrer uma lista, a você vai usar o "for of"
porque em aplicações normais, o mais importannte costuma ser o valor do elemento de uma lista,
nnão nescessariamente a posição que ele ocupa
*/

const lista = [10,20,30,40,50,60] // lista

for(const item in lista) { // item faz referencia aos elementos individuais presente na lista
    console.log(item) // print da posição dos elementos
}

const lista1 = ["maria", "joão", "lucas", "kauã"]
for(const nomes of lista1) {
    console.log(nomes) // semelhante, mas o resultado é diferente, com o "of", o resultado será o valor dos elementos
}