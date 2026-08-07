  import './style.css'
  import javascriptLogo from './assets/javascript.svg'
  import viteLogo from './assets/vite.svg'
  import ifce from './assets/ifce.png'
  import capaRioDesktop from './assets/capa-rio-jaguaribe-desktop.jpg'
  import capaRioMobile from './assets/capa-rio-jaguaribe-mobile.png'

  import { setupCounter } from './counter.js'

  document.querySelector('#app').innerHTML = `
    <header>
      <div id= "faixa-superior">
        <nav>
          <a  class= "link-unico estilo-texto" 
              href= "https://portal.ifce.edu.br/campus/aracati/">
              Instituto Federal de Educação, Ciência e Tecnologia do Ceará
          </a>
        </nav>

        <nav class="menu">
          <a href="#ouvidoria"><i class="fa-solid fa-headset"></i>Ouvidoria</a>
          <a href="#transparencia"><i class="fa-solid fa-circle-info"></i>Transparência</a>
          <a href="#Acessibilidade"><i class="fa-solid fa-face-smile"></i>Acessibilidade</a>
          <a href="#pesquisar"><i class="fa-solid fa-magnifying-glass"></i>Pesquisar</a>

          <a href="#facebook"><i class="fa-brands fa-square-facebook icon"></i></a>
          <a href="#instagram"><i class="fa-brands fa-square-instagram icon"></i></a>
          <a href="#email"><i class="fa-solid fa-envelope icon"></i></a>
        </nav>
      </div>
        
      <div id="faixa-meio">
        <img id="logo" src="${ifce}">
      </div>
      <div id="faixa-inferior">
        <nav class= "menu">
          <a href="index.html">Página inicial</a>
          <a href="about.html">Sobre o site</a>
          <a href="contact.html">Página de contato</a>
        </nav>
      </div>
    </header>

    <main id="about-background">
      <section class="corpo">
        <div id="about-pagina">
          <picture>
            <source srcset="${capaRioDesktop}" media="(min-width:768px)">
            <img class=""src="${capaRioMobile}">
          </picture>
        </div>
      </section>

      <section class="centraliza-conteudo">
        <div class="card">
          <h3 class= "centraliza-texto">Sobre o desenvolvedor</h3>
                  
          <p contenteditable="true" class="texto">
           <strong>Lorem ipsum dolor</strong> sit amet, consectetur adipiscing elit. Curabitur rutrum, velit ac tempus convallis, elit massa commodo erat, vitae auctor dui nulla et ex. Etiam sodales eros a felis laoreet ultricies. Nullam sed lorem dui. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Maecenas scelerisque mauris vitae sem posuere maximus. Aenean in rhoncus nisl, ac iaculis sapien. Aliquam vulputate convallis sollicitudin. Nullam sed volutpat neque, eu gravida lectus. Maecenas dictum id neque ac fringilla. Pellentesque ac metus vitae mi semper congue. Nam vitae elit vestibulum, congue erat sit amet, ullamcorper diam. Nunc tristique dui magna, a tempus nisl tempor ut.

           Integer quis <em>consectetur magna</em>. Nunc velit augue, scelerisque non vehicula vel, viverra at massa. Phasellus porta congue dui quis accumsan. Nulla suscipit dolor sit amet nibh laoreet, pretium pharetra odio placerat. Morbi ac elit in nunc eleifend pulvinar. Donec porta eget diam sit amet ornare. Nulla porttitor aliquam dolor a sagittis. Phasellus consequat odio non dolor venenatis tempus. Donec vel nisl convallis massa maximus ultrices in eu diam. Praesent a elit a tellus faucibus mollis. Suspendisse potenti.

           Etiam ac metus quis metus aliquam dapibus eu laoreet metus. Duis a velit at sapien ornare varius auctor malesuada diam. Fusce sed laoreet est. Mauris nec justo vitae neque semper varius non sit amet velit. Mauris eu pharetra ante. Nunc efficitur porta vestibulum. Vivamus lacinia odio nisi, non tincidunt dolor vulputate eget. Nullam pellentesque tortor sed metus tempor, vel congue felis dictum.

           Donec et risus mi. Integer felis turpis, viverra et finibus ac, varius eget arcu. Integer interdum est sit amet feugiat porta. Phasellus viverra posuere libero, sed semper lacus faucibus at. Nam nisl lacus, faucibus eget facilisis nec, mattis at tortor. Duis at augue lacinia, interdum odio at, varius elit. In hac habitasse platea dictumst. Phasellus sem felis, pharetra eu tempus venenatis, viverra eget tortor. Suspendisse lobortis nibh ac viverra pellentesque. Aliquam neque diam, euismod non convallis ac, luctus id turpis. Aliquam a accumsan sapien. Donec eleifend aliquam ex mattis ullamcorper.

           Donec at dignissim libero, fermentum mattis sapien. Sed ornare id metus quis molestie. Duis scelerisque fermentum tortor, a placerat ante condimentum iaculis. Sed lobortis nisi venenatis turpis suscipit, ac iaculis lacus venenatis. Morbi sed suscipit ipsum. In et libero viverra, mattis dolor quis, laoreet arcu. Phasellus varius nisl non rutrum vestibulum. Vestibulum non porta sapien, vitae suscipit lectus. Fusce tortor est, vehicula id metus quis, vehicula tempor nibh. Aenean varius nulla eu nulla porttitor, viverra pretium purus rutrum. Duis interdum ante at nibh viverra maximus. Suspendisse potenti. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia ultricies nisl tincidunt posuere.
          </p>
        </div>
      </section>
                
      <section class="corpo">
        <div class="card">  
          <h2>Tecnologias utilizadas</h2>

            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>JavaScript</li>
              <li>Vite</li>
              </ul>
        </div>
      </section>
    
    </main>
    <footer id="rodape">
        <p class="estilo-texto">© 2026 - Desenvolvido por Weverson Costa</p>
        <p class="estilo-texto">Ciência da Computação - IFCE Campus Aracati</p>
        
        <nav>
          <a href="#email">Contato</a>
          <a href="#instagram">Instagram</a>
          <a href="#github">GitHub</a>
        </nav>
    </footer>
  `

