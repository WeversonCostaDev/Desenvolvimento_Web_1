  import './style.css'
  import javascriptLogo from './assets/javascript.svg'
  import viteLogo from './assets/vite.svg'
  import ifce from './assets/ifce.png'

  import { setupCounter } from './counter.js'

  document.querySelector('#app').innerHTML = `
    <header>
        <div id= "faixa-superior">
          <nav>
            <a class= "link-unico" href= "https://portal.ifce.edu.br/campus/aracati/">Instituto Federal de Educação, Ciência e Tecnologia do Ceará</a>
          </nav>
            <nav class="menu">
              <a href="#ouvidoria"><i class="fa-solid fa-headset"></i>Ouvidoria</a>
              <a href="#transparencia"><i class="fa-solid fa-circle-info"></i>Transparência</a>
              <a href="#Acessibilidade"><i class="fa-solid fa-face-smile"></i>Acessibilidade</a>
              <a href="#pesquisar"><i class="fa-solid fa-magnifying-glass"></i>Pesquisar</a>

              <a href="#facebook"><i class="fa-brands fa-square-facebook icon"></i></a>
              <a href="#instagram"><i class="fa-brands fa-square-instagram icon"></i></i></a>
              <a href="#email"><i class="fa-solid fa-envelope icon"></i></i></a>
            </nav>
        </div>
        <div id="faixa-meio">
          <img id="logo" src="${ifce}">
        </div>
        <div id="faixa-inferior">
          <nav class= "menu">
            <a href="index.html">Página inicial</a>
            <a href="sobre.html">Sobre o site</a>
            <a href="contato.html">Página de contato</a>
          </nav>
        </div>
    </header>

    <main>
        <section>
            <div id=about-corpo>
                <div id=about-pagina>
                    
                </div>
            </div>

        </section>
    </main>

  `

  setupCounter(document.querySelector('#counter'))
