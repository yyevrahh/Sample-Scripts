const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,
  allowTouchMove: false,
  effect: 'fade',
    autoplay: {
        delay: 2000,
    },
    speed: 1000,

  pagination: {
    el: '.swiper-pagination',
  },
});

document.querySelector('.swiper').addEventListener('click', () => {
    swiper.slideNext();
});