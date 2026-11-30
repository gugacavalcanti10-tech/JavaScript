// ==========================================
// OPERADORES BITWISE (BIT A BIT)
// ==========================================

// Os operadores bitwise trabalham diretamente
// com a representação binária dos números (0 e 1).

let a = 5; // Binário: 0101
let b = 3; // Binário: 0011

// Podemos visualizar um número em binário
// utilizando o método toString(2).

console.log(a.toString(2)); // 101
console.log(b.toString(2)); // 11


// ==========================================
// 1. AND (&) - E
// ==========================================

// Retorna 1 quando ambos os bits são iguais a 1.
// Caso contrário, retorna 0.

// 0101 = 5
// 0011 = 3
// ----
// 0001 = 1

console.log(a & b); // 1


// ==========================================
// 2. OR (|) - OU
// ==========================================

// Retorna 1 quando pelo menos um dos bits é 1.

// 0101 = 5
// 0011 = 3
// ----
// 0111 = 7

console.log(a | b); // 7


// ==========================================
// 3. XOR (^) - OU EXCLUSIVO
// ==========================================

// Retorna 1 quando os bits são diferentes.
// Retorna 0 quando os bits são iguais.

// 0101 = 5
// 0011 = 3
// ----
// 0110 = 6

console.log(a ^ b); // 6


// ==========================================
// 4. NOT (~) - NEGAÇÃO
// ==========================================

// Inverte todos os bits do número.
// O que é 0 vira 1, e o que é 1 vira 0.

// JavaScript utiliza 32 bits nessas operações
// quando trabalhamos com o tipo Number.

// Para inteiros de 32 bits:
// ~x = -x - 1

console.log(~5);  // -6
console.log(~10); // -11
console.log(~0);  // -1


// ==========================================
// 5. LEFT SHIFT (<<) - ESQUERDA
// ==========================================

// Desloca os bits para a esquerda,
// preenchendo as posições da direita com zeros.

// 0101 = 5
// 1010 = 10

console.log(5 << 1); // 10
console.log(5 << 2); // 20
console.log(5 << 3); // 40

// Cada deslocamento equivale a multiplicar por 2,
// desde que não ocorra estouro dos 32 bits.


// ==========================================
// 6. RIGHT SHIFT (>>) - DIREITA
// ==========================================

// Desloca os bits para a direita,
// preservando o sinal do número.

// 0101 = 5
// 0010 = 2

console.log(5 >> 1);  // 2
console.log(20 >> 1); // 10
console.log(20 >> 2); // 5

// Para inteiros positivos, cada deslocamento
// equivale a dividir por 2, descartando a fração.


// ==========================================
// 7. UNSIGNED RIGHT SHIFT (>>>) 
// ==========================================

// Desloca os bits para a direita,
// preenchendo as posições da esquerda com zeros.

// Diferentemente do >>, não preserva o sinal.

console.log(5 >>> 1);  // 2
console.log(-5 >> 1);  // -3
console.log(-5 >>> 1); // 2147483645


// ==========================================
// DIFERENÇA ENTRE LÓGICOS E BITWISE
// ==========================================

// Operadores lógicos: avaliam se os valores
// são considerados verdadeiros ou falsos.

console.log(5 && 3); // 3
console.log(5 || 3); // 5
console.log(!5);     // false

// Operadores bitwise: manipulam diretamente
// os bits que compõem os números.

console.log(5 & 3); // 1
console.log(5 | 3); // 7
console.log(~5);    // -6


// ==========================================
// RESUMO
// ==========================================

// &   -> Ambos os bits precisam ser 1.
// |   -> Pelo menos um bit precisa ser 1.
// ^   -> Os bits precisam ser diferentes.
// ~   -> Inverte todos os bits.
// <<  -> Desloca os bits para a esquerda.
// >>  -> Desloca para a direita, preservando o sinal.
// >>> -> Desloca para a direita, preenchendo com zeros.