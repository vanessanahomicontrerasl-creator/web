// =========================
// 📁 js/app.js
// =========================

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

  card.addEventListener('mousemove', e => {

    const x = e.offsetX;
    const y = e.offsetY;

    card.style.transform = `
      rotateY(${x / 20}deg)
      rotateX(${y / 20}deg)
    `;

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform = 'rotateY(0deg) rotateX(0deg)';

  });

});

/* Animación de aparición */

const elementos = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {

  elementos.forEach(el => {

    const posicion = el.getBoundingClientRect().top;

    if(posicion < window.innerHeight - 100){

      el.style.opacity = 1;
      el.style.transform = 'translateY(0px)';

    }

  });

});