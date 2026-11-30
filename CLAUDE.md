# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Repositório de estudo de JavaScript (em português): aulas de um curso do YouTube e resumos do livro *Eloquent JavaScript*. Não há `package.json`, build, linter, bundler nem testes automatizados. As regras detalhadas de estilo, commits e PRs estão em `AGENTS.md`; siga-o.

## Executar uma aula

- Navegador: abra `NN-assunto/index.html` e acompanhe a saída no console das ferramentas de desenvolvedor.
- Node (se instalado): `node NN-assunto/aula.js`. Funciona para código sem DOM.
- Não há como rodar "um teste": a verificação é comparar a saída do console com os comentários da aula.

## Estrutura

- `NN-assunto/` é independente, sem código compartilhado entre aulas. Cada uma tem `index.html` e um script JS.
- A numeração tem lacunas (não existem as aulas 07, 09 e 13). Não renumere nem preencha as lacunas.
- Só o `01-ola-mundo/index.html` tem conteúdo (esqueleto HTML5 com `<script src="aula.js">` no fim do `<body>`). Nos demais, o `index.html` está vazio. Se precisar abri-los no navegador, copie o esqueleto de `01-ola-mundo`.
- Exceção de nome: `15-switch/` usa `aula15.js` em vez de `aula.js`. Em novas aulas use `aula.js` e mantenha o `<script>` apontando para o arquivo da própria pasta.
- `EloqueResumo/`: `cap1` são as anotações originais do capítulo 1 e `README.md` é a versão em Markdown.
- O `README.md` da raiz é a apresentação pessoal do estudo (tópicos e referências).

## Convenções

- Código e comentários em português. Os comentários são curtos e explicam o conceito ensinado.
- O uso de ponto e vírgula varia entre aulas; siga o estilo da aula que está editando.
- `const`/`let` por padrão, exceto quando a aula demonstra outra forma de declaração (por exemplo `var`).
- HTML com 4 espaços de indentação.
- Commits curtos com prefixo de tipo, por exemplo `docs: ...`.
