import Swiper, { Navigation, Mousewheel } from 'swiper';
Swiper.use([Navigation, Mousewheel]);

function setCarrosselProducts() {
  const productsSections = document.querySelectorAll('[data-carrosel-produtos]');

  productsSections.forEach(section => {
    const carousel = section.querySelector('.swiper');
    const next = section.querySelector('.swiper-button-next');
    const prev = section.querySelector('.swiper-button-prev');

    const newProductsCarousel = new Swiper(carousel, {
      slidesPerView: 4,
      spaceBetween: 21,
      watchOverflow: true,
      breakpoints: {
        325: { slidesPerView: 2 },
        520: { slidesPerView: 2 },
        991: { slidesPerView: 3 },
        1400: { slidesPerView: 4 },
      },
      mousewheel: {
        forceToAxis: true,
      },
      navigation: {
        nextEl: next,
        prevEl: prev,
      },
    });
  });
};

export default setCarrosselProducts
