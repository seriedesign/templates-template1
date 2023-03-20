import Swiper, { Navigation, Pagination, Lazy } from 'swiper';
Swiper.use([Navigation, Pagination, Lazy]);

const Home = {
  setFullbanner: () => {
    const fullbanners = document.querySelectorAll('[data-fullbanner]');

    fullbanners.forEach(section => {
      const carousel = section.querySelector('.swiper');
      const pagination = section.querySelector('.swiper-pagination');
      const next = section.querySelector('.swiper-button-next');
      const prev = section.querySelector('.swiper-button-prev');

      new Swiper(carousel, {
        slidesPerView: 1,
        watchOverflow: true,
        preloadImages: false,
        speed: 1000,
        lazy: {
          checkInView: true,
          loadPrevNext: false,
          loadOnTransitionStart: true,
        },
        navigation: {
          nextEl: next,
          prevEl: prev,
          disabledClass: '-disabled'
        },
        pagination: {
          el: pagination,
          type: 'bullets',
          clickable: true,
        },
      });
    });
  },

  setProducts: function() {
    const sections = document.querySelectorAll('[data-home-products]');

    sections.forEach(section => {
      const swiper = section.querySelector('.swiper');
      const next = section.querySelector('.swiper-button-next');
      const prev = section.querySelector('.swiper-button-prev');

      const newSwiper = new Swiper(swiper, {
        slidesPerView: 1,
        spaceBetween: 10,
        watchOverflow: true,
        preloadImages: false,
        lazy: {
          checkInView: true,
          loadPrevNext: true,
          loadPrevNextAmount: 2,
          loadOnTransitionStart: true
        },
        navigation: {
          nextEl: next,
          prevEl: prev,
          disabledClass: '-disabled'
        },
        breakpoints: {
          480: { slidesPerView: 2 },
          991: { slidesPerView: 3 },
          1280: { slidesPerView: 3, spaceBetween: 20 },
          1400: { slidesPerView: 4 }
        }
      })

    })
  },

  init: function () {
    this.setFullbanner();
    this.setProducts();
  },
};

window.addEventListener('DOMContentLoaded', () => {
  Home.init()
})
