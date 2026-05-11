 RELATÓRIO TÉCNICO
Refatoração do Sistema Legado Wordle Multi

 Disciplina
Engenharia de Software

 Objetivo
O objetivo deste trabalho foi realizar a refatoração completa de um sistema legado de um jogo estilo Wordle, aplicando conceitos de Engenharia de Software relacionados a:
Arquitetura MVC
Construção de Software
Code Smells
Modularização
Gerência de Configuração
Git/GitHub

1. Introdução
O sistema original apresentava um protótipo funcional de um jogo Wordle com:
suporte multilíngue
sistema de pontuação
múltiplas rodadas
Entretanto, o código possuía diversos problemas estruturais que dificultavam:
manutenção
evolução
testes
legibilidade
Grande parte da lógica do sistema estava concentrada em um único arquivo HTML contendo simultaneamente:
interface
lógica de negócio
controle da aplicação
Caracterizando um sistema altamente acoplado.

2. Problemas Encontrados no Sistema Original
2.1 Código Espaguete
Problema
Todo o sistema estava implementado em um único arquivo, misturando:
HTML
CSS
JavaScript
lógica do jogo
renderização
controle de eventos
Isso gerava:
alto acoplamento
baixa coesão
dificuldade de manutenção
Solução Aplicada
Foi implementada a arquitetura MVC, separando o sistema em:
model.js
view.js
controller.js

Além da separação dos arquivos:
index.html
style.css

2.2 Variáveis Sem Significado
Problema
O sistema utilizava variáveis com nomes sem significado semântico:
r_a
c_a
sc
m

Solução Aplicada
As variáveis foram substituídas por nomes descritivos:
currentRow
currentCol
score
board
secretWord

Melhorando significativamente a legibilidade.

2.3 Funções com Múltiplas Responsabilidades
Problema
A lógica principal do ENTER realizava simultaneamente:
validação
pontuação
renderização
controle de rodada
verificação de vitória
Violando o princípio de responsabilidade única.
Solução Aplicada
O código foi dividido em funções menores:
submitWord()
paintResult()
handleBackspace()
handleLetterInput()
startNextRound()
updateGameInfo()

Aplicando o padrão Composed Method.

2.4 Números Mágicos
Problema
O sistema utilizava valores fixos espalhados pelo código:
5
6
10
5

Solução Aplicada
Os valores foram centralizados em constantes:
WORD_LENGTH
MAX_ATTEMPTS
POINT_CORRECT
POINT_PRESENT

Melhorando:
manutenção
entendimento
reutilização

2.5 Inconsistência de Dados
Problema
O dicionário continha palavras incompatíveis com o tamanho esperado pelo tabuleiro.
Exemplo:
"CODE"

Possuindo apenas 4 letras.
Solução Aplicada
Foi implementada validação automática:
.filter(word => word.length === this.WORD_LENGTH)

Garantindo integridade dos dados.

2.6 Repetição Excessiva de Palavras
Problema
O sistema original podia repetir a mesma palavra consecutivamente.
Solução Aplicada
Foi criado um sistema de controle de palavras utilizadas:
a palavra sorteada é removida da lista
nenhuma palavra é repetida até o consumo completo do banco
Melhorando a experiência do usuário.

3. Arquitetura MVC Aplicada
3.1 Model
Arquivo:
model.js

Responsabilidades:
lógica do jogo
gerenciamento do estado
pontuação
controle de palavras
controle das rodadas

3.2 View
Arquivo:
view.js

Responsabilidades:
renderização do tabuleiro
atualização visual
mensagens ao usuário
atualização da interface

3.3 Controller
Arquivo:
controller.js

Responsabilidades:
captura de eventos
comunicação entre Model e View
coordenação do fluxo do jogo

4. Modularização
O projeto foi dividido em múltiplos arquivos:
wordle-mvc/
│
├── index.html
├── style.css
├── model.js
├── view.js
├── controller.js
├── README.md
└── RELATORIO.md

Essa organização melhorou:
reutilização
manutenção
escalabilidade

5. Gerência de Configuração com GitHub
Durante o desenvolvimento foram utilizadas:
branches
commits incrementais
integração via merge
Branches utilizadas:
feature/mvc-architecture
feature/code-refactor
feature/git-documentation

Exemplos de commits:
implementação da arquitetura MVC
refatoração de nomenclaturas
validação de palavras
remoção de números mágicos

6. Tecnologias Utilizadas
HTML5
CSS3
JavaScript ES6
Git
GitHub
VS Code
Live Server

7. Resultados Obtidos
Após a refatoração o sistema passou a apresentar:
✅ melhor organização
✅ maior legibilidade
✅ menor acoplamento
✅ maior coesão
✅ facilidade de manutenção
✅ melhor escalabilidade
✅ melhor reutilização de código
✅ maior qualidade arquitetural

8. Conclusão
A aplicação da arquitetura MVC e das boas práticas de construção de software permitiu transformar um sistema legado altamente acoplado em uma aplicação modular, organizada e preparada para evolução futura.
As melhorias implementadas tornaram o sistema:
mais limpo
mais legível
mais reutilizável
mais fácil de evoluir
Além disso, a utilização de Git/GitHub permitiu uma gerência de configuração mais profissional e organizada.


