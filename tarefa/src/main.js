  import './style.css'
  import javascriptLogo from './assets/javascript.svg'
  import viteLogo from './assets/vite.svg'
  import rioJaguaribe from './assets/rioJaguaribe.jpg'
  import ifce from './assets/ifce.png'
  import canoaQuebrada from './assets/canoa-quebrada.jpg'
  import castanhao from './assets/castanhao.jpg'
  import pontalMaceio from './assets/pontal-maceio.jpg'
  import lajedo from './assets/lajedo-da-soledade.jpg'

  import { setupCounter } from './counter.js'

  document.querySelector('#app').innerHTML = `
  <section >
    <header>
      <div id= "faixa-superior">
        <nav >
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
      <section>
        <div class=galeria>
          <img class="imagem" src= "${rioJaguaribe}">
          <details class= "detalhes-galeria">
            <summary>
              Rio do Jaguaribe
            </summary>
              <p>
                TEXTO
              </p>
              <iframe class="inframe-galeria" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d930122.5848697021!2d-38.76388878880472!3d-4.959138292672579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b84da03cf58113%3A0xcc015cac9d522075!2sRio%20Jaguaribe!5e1!3m2!1spt-BR!2sbr!4v1785774852063!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </details>

          <img class="imagem" src= "${pontalMaceio}">
          <details class= detalhes-galeria>
            <summary>
              Pontal de Maceió, Fortim-CE
            </summary>
              <p>
                TEXTO
              </p>
              <iframe class= inframe-galeria src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1863496.6295500663!2d-41.800399037500036!3d-3.6261877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c0438a99ec64e5%3A0xd2b1ea0f71bd2acd!2sCachoeira%20do%20Urub%C3%BA!5e1!3m2!1spt-BR!2sbr!4v1785775491830!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </details>

          <img class="imagem" src= "${castanhao}">
          <details class="detalhes-galeria">
            <summary>
              Castanhão, Alto Santo-CE
              </summary>
              <p>
                TEXTO
              </p>
                <iframe class="inframe-galeria" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29042.827753496873!2d-38.44606241305673!3d-5.4671247431375605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7bb999ef173c059%3A0xe85a4b966c2aae09!2sCastanh%C3%A3o%2C%20Alto%20Santo%20-%20CE%2C%2062970-000!5e1!3m2!1spt-BR!2sbr!4v1785777429206!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
            </details>

          <img class="imagem" src= "${lajedo}">
          <details class=detalhes-galeria>
            <summary>
              Lajedo da soledade, Apodi-RN
            </summary>
              <p>
                TEXTO
              </p>
              <iframe class= "inframe-galeria" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3629.5489778397346!2d-37.83255312544909!3d-5.59821729438259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ba5794f514f9b9%3A0xf2054f5e190c7397!2sLajedo%20de%20Soledade!5e1!3m2!1spt-BR!2sbr!4v1785779785418!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </details>

          <img class="imagem" src= "${castanhao}">
            <details>
              <summary>
                Cachoeira do urubu
              </summary>
                <p>
                  TEXTO
                </p>
            </details>
        </div>
      </section>


    </header>
  </section>
  `

  setupCounter(document.querySelector('#counter'))
