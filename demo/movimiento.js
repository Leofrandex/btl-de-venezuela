/* ============================================================================
   BTL de Venezuela  |  demostracion no oficial preparada por oito
   movimiento.js

   El anclaje del heroe (hero=scroll-pinned) NO vive aca: lo hace `position:
   sticky` en estilo.css, asi que el heroe se queda quieto aunque GSAP nunca
   cargue y se apaga en telefono con un media query en vez de con una rama de
   codigo. Esa era la forma en que esta cara falla, segun kit/dado/heroes.md:
   pin en escritorio, roto en movil.

   Lo que si hace este archivo, y nada de ello decide si el contenido se lee:

   1. El scrub de la foto del heroe mientras los cinco pasos suben.
   2. Cual de los cinco pasos esta activo, por posicion en la ventana.
   3. El carril de las diez areas (listas=carrusel) enganchado al scroll
      vertical en escritorio. El carril ya se desplaza solo con scroll-snap
      nativo: si GSAP no carga, sigue funcionando con el dedo.
   4. Revelados escalonados, montados sobre texto que YA esta en la pagina.

   Todo entra por `html.js`: sin JavaScript la clase no se pone, la regla que
   esconde no aplica, y la pagina se lee completa.
   ============================================================================ */

(function () {
  'use strict';

  var raiz = document.documentElement;
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');

  // La clase se pone antes de nada: es la que activa las reglas de revelado.
  // Si el visitante pidio menos movimiento, no se pone y no se esconde nada.
  if (!quieto.matches) raiz.classList.add('js');

  var pasos = Array.prototype.slice.call(document.querySelectorAll('.paso'));
  var reveles = Array.prototype.slice.call(document.querySelectorAll('.rev'));
  var carril = document.querySelector('.carril');

  function marcar(i) {
    for (var k = 0; k < pasos.length; k++) {
      pasos[k].setAttribute('data-activo', k === i ? 'si' : 'no');
    }
  }

  function revelarTodo() {
    for (var i = 0; i < reveles.length; i++) reveles[i].classList.add('rev-listo');
  }

  var hayST = typeof window.gsap !== 'undefined' &&
              typeof window.ScrollTrigger !== 'undefined';

  // Sin GSAP o con movimiento reducido: se muestra todo de una vez y se sale.
  // La pagina queda completa, quieta y con el primer paso marcado.
  if (!hayST || quieto.matches) {
    revelarTodo();
    if (pasos.length) marcar(0);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power2.out', duration: 0.6 });

  /* --- 4. revelados ------------------------------------------------------ */

  reveles.forEach(function (el) {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: function () {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: parseFloat(el.getAttribute('data-retraso') || '0'),
          ease: 'power3.out',
          onStart: function () { el.classList.add('rev-listo'); }
        });
      }
    });
  });

  // Red de seguridad: si un trigger no llega a disparar (una imagen que
  // reacomoda el layout, por ejemplo), a los cuatro segundos se revela todo.
  window.setTimeout(revelarTodo, 4000);
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });

  /* --- 2. cual de los cinco pasos esta activo --------------------------- */

  pasos.forEach(function (p, i) {
    ScrollTrigger.create({
      trigger: p,
      start: 'top 68%',
      end: 'bottom 45%',
      onEnter: function () { marcar(i); },
      onEnterBack: function () { marcar(i); }
    });
  });

  var mm = gsap.matchMedia();

  /* --- 1. escritorio: la foto respira mientras el proceso sube ---------- */

  mm.add('(min-width: 900px)', function () {
    var foto = document.querySelector('.heroe-fondo img');
    var titular = document.querySelector('.heroe h1');
    var bajada = document.querySelector('.heroe-bajada');
    var cue = document.querySelector('.heroe-cue');

    if (foto) {
      gsap.to(foto, {
        scale: 1.16,
        ease: 'none',
        scrollTrigger: {
          trigger: '.heroe',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      });
    }

    // Una sola idea de movimiento en el heroe: el titular cede peso al proceso.
    if (titular) {
      gsap.to([titular, bajada], {
        scale: 0.94,
        opacity: 0.55,
        transformOrigin: 'left center',
        ease: 'none',
        scrollTrigger: {
          trigger: '.proceso',
          start: 'top 70%',
          end: 'top top',
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      });
    }

    if (cue) {
      gsap.to(cue, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.heroe', start: 'top top', end: '+=220', scrub: true }
      });
    }

    /* --- 3. el carril se arrastra con el scroll vertical ---------------- */

    var quitar = null;
    if (carril) {
      var sobra = function () { return carril.scrollWidth - carril.clientWidth; };
      if (sobra() > 40) {
        var st = ScrollTrigger.create({
          trigger: '.areas',
          start: 'top top',
          end: function () { return '+=' + Math.max(sobra(), 1); },
          pin: '.areas-pin',
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: function (self) { carril.scrollLeft = sobra() * self.progress; }
        });
        quitar = function () { st.kill(); };
      }
    }

    return function () {
      if (quitar) quitar();
      if (carril) carril.scrollLeft = 0;
      gsap.set(['.heroe h1', '.heroe-bajada', '.heroe-cue', '.heroe-fondo img'],
               { clearProps: 'all' });
    };
  });
})();
