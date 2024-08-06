import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules'

export default function setFullbanner() {
    const fullbanners = document.querySelectorAll('[data-fullbanner]');

    fullbanners.forEach(section => {
      const carousel = section.querySelector('.swiper');
      const pagination = section.querySelector('.swiper-pagination');
      const next = section.querySelector('.swiper-button-next');
      const prev = section.querySelector('.swiper-button-prev');
  
      new Swiper(carousel, {
          modules: [Navigation, Pagination],
          slidesPerView: 1,
          watchOverflow: true,
          speed: 1000,
          pagination: {
              el: pagination,
              type: 'bullets',
              clickable: true,
          },
              breakpoints: {
        992: {
          navigation: {
            nextEl: next,
            prevEl: prev,
            disabledClass: '-disabled',
          },
        },
      }
      });
    });
}
