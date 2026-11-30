# Capítulo 2 — Estrutura de programa

Este resumo reúne os conceitos que dão forma a um programa em JavaScript: expressões e instruções, variáveis, funções, condicionais, laços e convenções de estilo.

## Expressões e instruções

Um fragmento de código que produz um valor é uma **expressão**. Todo valor escrito literalmente (`22`, `"texto"`) é uma expressão, assim como `-1` e `1 + 1`, que combinam valores com operadores.

Uma **instrução** (*statement*) é um programa completo ou uma parte dele que faz alguma coisa. Ela termina com ponto e vírgula:

```js
1;          // expressão usada como instrução: não faz nada de útil
!false;     // idem

let numero = 3; // instrução: cria uma variável
```

Uma instrução cujo único efeito é produzir um valor que ninguém usa é inútil. Já as que alteram o estado do programa (criam variáveis, exibem texto, mudam valores) têm efeito, chamado de *efeito colateral*.

> Em muitos casos o ponto e vírgula pode ser omitido, pois o JavaScript o insere automaticamente. Mas há situações ambíguas, por isso é bom escolher um estilo e mantê-lo.

## Variáveis (*bindings*)

Uma variável associa um nome a um valor, permitindo guardá-lo para usar depois. O valor atual fica "preso" ao nome, e não dentro dele.

```js
let caught = 5 * 5;
console.log(caught); // 25
```

Uma variável pode ser reatribuída, e o valor antigo é descartado:

```js
let mood = "light";
console.log(mood); // "light"

mood = "dark";
console.log(mood); // "dark"
```

Uma variável declarada sem valor inicial recebe `undefined`. Também é possível declarar várias de uma vez:

```js
let um = 1, dois = 2;
```

### `let`, `const` e `var`

- `let`: variável que pode receber novos valores.
- `const`: variável cujo valor não será reatribuído (uma constante).
- `var`: forma antiga de declaração, com regras de escopo diferentes. Aparece em código mais antigo.

```js
const pi = 3.14;
// pi = 3; // TypeError: não é possível reatribuir uma constante
```

### Nomes de variáveis

- Podem ter letras, dígitos, `_` e `$`.
- Não podem começar com dígito nem conter espaços.
- Não podem ser **palavras reservadas** (`let`, `const`, `if`, `for`, `function`, `return`, `class` e outras).

### O ambiente

O conjunto de variáveis e valores que existe em determinado momento é chamado de **ambiente**. Ao iniciar um programa, ele já não está vazio: sempre contém variáveis da linguagem e do navegador (ou do Node), como `console` e `prompt`.

## Funções

Uma função é um trecho de programa envolvido por um valor, que pode ser **chamado** (executado) com parênteses. Os valores entre parênteses são os **argumentos**.

```js
prompt("Digite um número");  // abre uma caixa de diálogo (só no navegador)
console.log("Olá");          // exibe um valor no console
```

Executar uma função é *invocá-la*, *chamá-la* ou *aplicá-la*.

### Valores de retorno

Uma função pode produzir um valor, chamado de **valor de retorno**. Qualquer coisa que produza um valor é uma expressão, então chamadas de função podem ser usadas dentro de expressões maiores:

```js
console.log(Math.max(2, 4));        // 4
console.log(Math.min(2, 4) + 100);  // 102
```

`console.log` não tem valor de retorno útil: ela só exibe algo (efeito colateral). Por isso, retorna `undefined`.

### Criando funções

Você pode criar as suas próprias funções e guardá-las em variáveis:

```js
function dobro(n) {
    return n * 2;
}

console.log(dobro(4)); // 8
```

`return` encerra a função e define o valor que ela devolve. Sem `return`, o resultado é `undefined`.

## Condicionais

Nem todo programa é uma linha reta. O **controle de fluxo** permite escolher qual instrução executar. A instrução `if` executa um bloco somente se a condição for verdadeira:

```js
let numero = 10;

if (numero > 9) {
    console.log("maior que 9");
}
```

Com `else`, define-se o que fazer quando a condição é falsa:

```js
if (numero > 9) {
    console.log("maior que 9");
} else {
    console.log("menor ou igual a 9");
}
```

Para mais de duas possibilidades, encadeie `else if`. As condições são avaliadas em ordem, e só o primeiro bloco verdadeiro é executado:

```js
if (numero < 10) {
    console.log("pequeno");
} else if (numero < 100) {
    console.log("médio");
} else {
    console.log("grande");
}
```

### `switch`

Quando um mesmo valor é comparado com várias opções, o `switch` é mais claro que muitos `if` encadeados. Cada `case` deve terminar com `break`, senão a execução "cai" para o caso seguinte:

```js
switch (colocacao) {
    case 1:
        console.log("primeiro");
        break;
    case 2:
        console.log("segundo");
        break;
    default:
        console.log("fora do pódio");
}
```

## Laços

Laços executam o mesmo código várias vezes, enquanto uma condição for verdadeira. Sem eles, seria preciso repetir o código manualmente.

### `while`

Testa a condição **antes** de cada repetição. Se ela já começar falsa, o corpo nunca executa:

```js
let numero = 0;

while (numero <= 12) {
    console.log(numero);
    numero = numero + 2;
}
// 0, 2, 4, 6, 8, 10, 12
```

### `do ... while`

Executa o corpo **ao menos uma vez**, porque a condição é testada depois:

```js
let nome;

do {
    nome = prompt("Quem é você?");
} while (!nome);
```

### `for`

Reúne em uma só linha a inicialização, a condição e a atualização do contador:

```js
for (let i = 0; i < 5; i++) {
    console.log("contador:", i);
}
```

Cada parte é separada por ponto e vírgula:
1. `let i = 0`: executada uma vez, antes do laço.
2. `i < 5`: testada antes de cada repetição.
3. `i++`: executada ao fim de cada repetição.

Cuidado com a condição. Escrever `i == 10` em vez de `i < 10` faz o laço nem começar, já que `i` começa em `0`. O contrário, uma condição que nunca fica falsa, gera um **laço infinito**.

### `break` e `continue`

- `break` sai do laço imediatamente.
- `continue` pula para a próxima repetição.

```js
for (let i = 0; i < 10; i++) {
    if (i == 3) continue; // pula o 3
    if (i == 6) break;    // encerra no 6
    console.log(i);
}
// 0, 1, 2, 4, 5
```

### Atualizando variáveis de forma resumida

Para alterar o valor de uma variável a partir do valor atual, há atalhos:

```js
contador += 1;  // contador = contador + 1
contador -= 2;  // contador = contador - 2
contador *= 2;  // contador = contador * 2
contador++;     // soma 1
contador--;     // subtrai 1
```

## Estilo

O computador aceita código mal formatado, mas quem lê é uma pessoa. Algumas convenções ajudam:

- **Indentação:** o código dentro de um bloco `{ }` é recuado, o que deixa visível quais blocos estão dentro de quais.
- **Chaves:** em blocos com uma só instrução elas são opcionais, mas usá-las evita erros.
- **Nomes:** em *camelCase*, começando com minúscula e com cada nova palavra em maiúscula (`minhaVariavel`, `calcularTotal`). Nomes de construtores (classes) começam com maiúscula.
- **Nomes descritivos:** `total` diz mais que `t`.
- **Comentários:** o JavaScript ignora o que vem depois de `//` (até o fim da linha) e o que está entre `/*` e `*/`. Servem para explicar o *porquê* do código.

```js
// comentário de uma linha

/*
   comentário
   de várias linhas
*/
```

## Resumo

| Conceito | Ideia principal |
|---|---|
| Expressão | Produz um valor |
| Instrução | Faz algo, tem efeito no programa |
| Variável | Associa um nome a um valor (`let`, `const`, `var`) |
| Função | Valor chamável, pode devolver um resultado com `return` |
| `if` / `else` / `switch` | Escolhem qual código executar |
| `while` / `do` / `for` | Repetem código enquanto a condição for verdadeira |
| `break` / `continue` | Saem do laço / pulam para a próxima repetição |
| Estilo | Indentação, nomes claros e comentários úteis |
