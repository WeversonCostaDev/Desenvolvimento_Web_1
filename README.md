Como executar o projeto
1 - ao baixar o projeto, execute no terminal o comando npm install
2 - e para executar o projeto use o comando npm run dev

Checklist

1 - Estrutura semântica -> arquivo main.js
2 - Tags de metadados -> index.html
3 - Tags de mídia -> main.js e about.js
4 - Tags para conteúdo interativo sem css: main.js
5 - Tags para conteúdo interativo sem css: index.html, about.html, contact.html
6 - Uso de elementos para formatação textual: Eu utilizei CSS para fazer formatação e personalização de texto.
7 - Uso da tag <details> para organizar as informações na página inicial: -> main.js
8 - Imagens Responsivas: Uso das tags <picture> e <source> para carregar imagens
diferentes: Eu implementei isso apenas na página about.js pois o prazo já estava muito apertado.
9 - Configurar (e compreender) o uso da tag <meta name="viewport"
content="width=device-width, initial-scale=1.0"> nas páginas web: Aqui não tem muito segredo, o width=device-width vai ajustar para o tamanho da tela que eu estiver usando, e o initial-scale=1.0 é um zoom em 100% que é o normal.
10 - Demais tags comuns no Html: Essa aqui se vê nos 3 arquivos, main.js, contact.js e about.js
11 - No formulário, explore os diferentes tipos de input específicos:
Página contact.js
12 - Uso da tag <video> para exibir um vídeo na página web: Página main.js
13 - Atributos HTML: 
Accesskey -> contact.js, adicionei no botão de submit com a tecla 'e' como atalho.
contenteditable -> about.js usado para editar o campo sobre desenvolveres
download -> main.js, disponibilizei um pdf para download
loading -> main.js, usei isso nas localizações do googlemaps
alt -> aplique em algumas imagens do main.js
aria-label -> contact.js aplicado em um botão de submit


# Desenvolvimento_Web_1

Diário do desenvolvedor

Olá, espero que esteja bem. Aqui vai um pouco da minha experiência desenvolvendo essa tarefa.
De início percebi hoje (escrevo esse trecho no terceiro dia) que escrevi no arquivo README os dias 1 e 2 e não salvei as alterações que escrevi.
Então estou replicando o que escrevi nos dias anteriores.

Dia 1 - Comecei desenvolvendo o projeto e fiz o cabeçalho, mas achei a estrutura bagunçada, faz muito tempo que não escrevo nada em html e css, por esses motivos demorei muito para conseguir iniciar algo, visto que não me lembrava de muita coisa, então precisei rever muitos conceitos e também me deparei com coisas que nunca tinha visto. Meu conhecimento em frontend é limitado e raso do meu ponto de vista.

Dia 2 - Refiz a estrutura em uma nova branch, no segundo dia estava com a mente mais fresca com as coisas que revi de html e css, mesmo assim ainda tive certas dificuldades, principalmente com o posicionamento do elementos na tela, mas obtive resultados, o cabeçalho foi concluído.

Dia 3 - No dia 3 eu estava praticamente concluindo a galeria de fotos. Lendo os requisitos percebi que o professor pediu que utilizassemos <picture> para por as imagens, fiquei um pouco preocupado, já perdi bastante tempo procurando imagens, e ainda vou precisar me ater a redimencionar todas elas, pensei em fazer apenas em uma imagem para demonstrar que sei fazer, provalmente uma imagem na página about.html. Ainda estou decidindo.

Dia 4 - É quinta-feira e o prazo está acabando, estou tentando terminar isso hoje o mais breve possível. Me questiono se vou conseguir fazer uso de todos os itens da checklist. Hoje eu adicionei vídeos na tela principal, e consertei erros de layout do projeto. As minhas classes de Css não ficaram genéricas o suficiente, gostaria de ter feito um planejamento melhor.
usei css para fazer formatação e estilo que queria, descartando algumas formatações html mais simples. Foi soliciado 20 commits, mas eu não consegui produzir tantos commits, já que não tenho muito tempo livre sobrando, então... Apesar disso, acho que ficou aceitável.

Dia 5 - Esqueci de adicionar o rodapé. Fiz um e adicionei ao projeto, também fiz pequenas adições de algumas tags html como <em> estrong, apenas para estar lá.