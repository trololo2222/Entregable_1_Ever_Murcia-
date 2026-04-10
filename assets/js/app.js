document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 800,
    once: true
  });

  const botonMenu = document.getElementById('btnHamburguesa');
  const panelMenu = document.getElementById('menuLinks');
  const enlaces = document.querySelectorAll('.menu-links a');
  const menuPrincipal = document.getElementById('menuPrincipal');
  const botonArriba = document.getElementById('btnIrArriba');
  const formulario = document.getElementById('formularioInteres');
  const respuesta = document.getElementById('respuestaFormulario');
  const secciones = document.querySelectorAll('header[id], main section[id]');

  botonMenu.addEventListener('click', () => {
    panelMenu.classList.toggle('abierto');
  });

  enlaces.forEach((enlace) => {
    enlace.addEventListener('click', () => {
      panelMenu.classList.remove('abierto');
    });
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    respuesta.textContent = 'Registro enviado correctamente. ¡Gracias por tu interés!';
    formulario.reset();
  });

  const actualizarNavegacion = () => {
    const desplazamiento = window.scrollY;

    menuPrincipal.classList.toggle('menu-fijo', desplazamiento > 14);
    botonArriba.classList.toggle('visible', desplazamiento > 420);

    let seccionActiva = 'inicio';

    secciones.forEach((seccion) => {
      const inicio = seccion.offsetTop - 140;
      const fin = inicio + seccion.offsetHeight;
      if (desplazamiento >= inicio && desplazamiento < fin) {
        seccionActiva = seccion.id;
      }
    });

    enlaces.forEach((enlace) => {
      const destino = enlace.getAttribute('href').replace('#', '');
      enlace.classList.toggle('activo', destino === seccionActiva);
    });
  };

  window.addEventListener('scroll', actualizarNavegacion);
  actualizarNavegacion();

  botonArriba.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
