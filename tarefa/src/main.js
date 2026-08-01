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
      <div class="linha container">
        <div>Campus aracati</div>
        <nav>

            <a href="#">
              <i class="fa-solid fa-headphones"></i>
              Ouvidoria
            </a>
          
            <a href="#">
              <i class="fa-solid fa-circle-info"></i>
              Transparência
            </a>
          
            <a href="#">
              <i class="fa-regular fa-face-smile"></i>
              Acessibilidade
            </a>
          
            <a href="#">
              <i class="fa-solid fa-magnifying-glass"></i>
              Pesquisa
            </a>
           
          <i class="fa-brands fa-square-facebook"></i>
          <i class="fa-brands fa-square-instagram"></i>
          <i class="fa-regular fa-envelope"></i>

        </nav>
      </div>

      <div>
        <img class=logo src="${ifce}" alt= "Logo do IFCE">
      </div>

      <div class=linha> conteudo
      </div>
    </header>
  </section>
  `

  setupCounter(document.querySelector('#counter'))
