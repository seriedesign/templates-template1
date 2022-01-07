import ProductsSwiper from '../components/productsSwiper';

import Swiper, { Navigation, Pagination } from 'swiper';
Swiper.use([Navigation, Pagination]);

const home = {
  setFullbanner: function () {
    const fullbannerSections = document.querySelectorAll('[data-fullbanner]');
    fullbannerSections.forEach((section) => {
      const carousel = section.querySelector('.swiper');
      const pagination = section.querySelector('.swiper-pagination');
      const next = section.querySelector('.swiper-button-next');
      const prev = section.querySelector('.swiper-button-prev');

      const newFullbanner = new Swiper(carousel, {
        slidesPerView: 1,
        spaceBetween: 0,
        watchOverflow: true,
        navigation: {
          nextEl: next,
          prevEl: prev
        },
        pagination: {
          el: pagination,
          type: 'bullets',
          clickable: true,
        },
      });
    });
  },
  init: function () {
    this.setFullbanner();
    ProductsSwiper();
  },
};

export default home
