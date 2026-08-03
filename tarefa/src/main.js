  import './style.css'
  import javascriptLogo from './assets/javascript.svg'
  import viteLogo from './assets/vite.svg'
  import heroImg from './assets/hero.png'
  import rioJaguaribe from './assets/rioJaguaribe.jpg'
  import ifce from './assets/ifce.png'
  import { setupCounter } from './counter.js'

  document.querySelector('#app').innerHTML = `
  <section >
    <header>

      <div id= "faixa-superior">
        <nav class=menu>
          <a href= "https://portal.ifce.edu.br/campus/aracati/">Instituto Federal de Educação, Ciência e Tecnologia do Ceará</a>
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
        <nav>
          <a>Página inicial</a>
          <a>Sobre o site</a>
          <a>Página de contato</a>
        </nav>
      </div>

    </header>
  </section>
  `

  setupCounter(document.querySelector('#counter'))
