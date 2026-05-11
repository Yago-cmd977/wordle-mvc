## Wordle MVC — Refatoração de Sistema Legado

##  Disciplina

Engenharia de Software

---

#  Objetivo do Projeto

Este projeto tem como objetivo realizar a refatoração de um sistema legado de um jogo estilo Wordle, originalmente desenvolvido sem padrões de arquitetura e com diversos problemas de manutenção.

A proposta consiste em aplicar:

* Arquitetura MVC
* Boas práticas de construção de software
* Modularização
* Controle de versão com Git/GitHub
* Organização e documentação profissional

---

#  Arquitetura Utilizada

O sistema foi refatorado utilizando o padrão arquitetural MVC (Model-View-Controller).

##  Model (`model.js`)

Responsável por:

* lógica do jogo
* gerenciamento das palavras
* controle de pontuação
* estado da partida
* controle de rodadas
* seleção das palavras

---

##  View (`view.js`)

Responsável por:

* renderização do tabuleiro
* atualização visual
* exibição de mensagens
* atualização da interface

---

##  Controller (`controller.js`)

Responsável por:

* captura de eventos do teclado
* tratamento dos botões
* comunicação entre Model e View
* controle do fluxo do jogo

---

#  Estrutura do Projeto

```text
wordle-mvc/
│
├── index.html
├── style.css
├── model.js
├── view.js
├── controller.js
├── README.md
└── RELATORIO.md
```

---

#  Funcionalidades

✅ Sistema multilíngue
✅ Seleção de idioma
✅ Sistema de pontuação
✅ Controle de rodadas
✅ Validação de palavras
✅ Não repetição de palavras
✅ Interface responsiva
✅ Arquitetura MVC
✅ Modularização completa

---

#  Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript ES6
* Git
* GitHub
* VS Code
* Live Server

---

#  Como Executar o Projeto

## Pré-requisitos

* VS Code
* Extensão Live Server

---

## Passo a Passo

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

---

### 2. Abrir no VS Code

```text
File → Open Folder
```

---

### 3. Instalar a extensão Live Server

Extensão recomendada:

* Live Server

---

### 4. Executar

Clique com botão direito em:

```text
index.html
```

Depois:

```text
Open with Live Server
```

---

#  Estratégia de Branches

O projeto foi desenvolvido utilizando branches separadas para cada DTP:

```text
feature/mvc-architecture
feature/code-refactor
feature/git-documentation
```

Posteriormente integradas à branch principal através de Pull Requests.

---

#  Autor

Projeto desenvolvido para a disciplina de Engenharia de Software.

