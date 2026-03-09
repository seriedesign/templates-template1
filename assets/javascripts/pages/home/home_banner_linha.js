import Swiper from 'swiper';
import { Pagination, Autoplay } from 'swiper/modules';

export default function setBannersLinha() {
  const sections = document.querySelectorAll('[data-banner-linha]');

  sections.forEach((section) => {
    const config = {
      autoplayActive: section.getAttribute('data-autoplay-active') === 'true',
      autoplayDelay: parseInt(section.getAttribute('data-autoplay-delay'), 10) * 1000,
      transitionSpeed: parseInt(section.getAttribute('data-transition-speed'), 10) * 1000
    };

    const carousel = section.querySelector('.swiper');
    const pagination = section.querySelector('.swiper-pagination');

    new Swiper(carousel, {
      modules: [Pagination, Autoplay],
      slidesPerView: 1.2,
      spaceBetween: 8,
      watchOverflow: true,
      speed: config.transitionSpeed,
      autoplay: config.autoplayActive ? {
        delay: config.autoplayDelay,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      } : false,
      pagination: {
        el: pagination,
        type: 'bullets',
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        992: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });
  });
}
