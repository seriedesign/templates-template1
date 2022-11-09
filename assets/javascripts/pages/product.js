import FormNotify from '../components/formNotify';
import Shipping from '../components/shipping';
import Store from '../components/store';

import { slideToggle } from '../components/utilities';

import Swiper, { Navigation, Lazy, Zoom, Thumbs } from 'swiper';
Swiper.use([Navigation, Lazy, Zoom, Thumbs]);

window.sliderProduct = []

const Product = {
  sectionProduct: document.querySelector('[data-section-product]'),
  wrapperImages: document.querySelector('[data-product-images]'),
  sliderProduct: document.querySelector('[data-product-images] [data-main-slider]'),
  thumbsProduct: document.querySelector('[data-product-images] [data-slider-thumbs]'),
  
  // Exibe as primeiras imagens do produto ** Importante para quando houver imagem por sku **
  showFirstImages: function () {
    const _this = this;
    const id = document.querySelector('[data-section-product]').getAttribute('data-product');
    const variants = window.productVariants[id];
    const imagesWithoutSkus = _this.sliderProduct.querySelectorAll('.image-without-sku');

    let thumbsWithoutSkus = [];
    if (_this.thumbsProduct) thumbsWithoutSkus = _this.thumbsProduct.querySelectorAll('.image-without-sku');

    if (imagesWithoutSkus && imagesWithoutSkus.length > 0) {
      // Todas as imagens sem skus são exibidas sempre
      imagesWithoutSkus.forEach(image => {
        image.classList.remove('-inactive')
        image.classList.add('-active')
      });
      thumbsWithoutSkus.forEach(thumb => {
        thumb.classList.remove('-inactive');
        thumb.classList.add('-active')
      })

    } else {
      // Percorre todas as variantes
      for (let i = 0; i < variants.length; i++) {
        if (variants[i].main) {
          //console.info(variants[i]);

          // Procura imagens que contém o SKU da variante
          const images = _this.sliderProduct.querySelectorAll('[data-image]');
          const imagesWithSku = images.filter(image => {
            if (image.getAttribute('data-skus-image').includes(variants[i].sku)) {
              return image
            }
          })

          imagesWithSku.forEach((image) => {
            image.classList.remove('-inactive');
            image.classList.add('-active');
          });

          const thumbs = _this.thumbsProduct.querySelectorAll('[data-image-thumb]');
          const thumbsWithSku = thumbs.filter(thumb => {
            if (thumb.getAttribute('data-skus-image').includes(variants[i].sku)) {
              return thumb
            }
          })

          thumbsWithSku.forEach((thumb) => {
            thumb.classList.remove('-inactive');
            thumb.classList.add('-active');
          });
        }
      }
    }
  },
  setGallery: function () {
    const thumbs = new Swiper('[data-slider-thumbs]', {
      direction: 'vertical',
      slidesPerView: 5,
      spaceBetween: 10,
      speed: 1000,
      watchSlidesProgress: true,
      watchOverflow: true,
      preloadImages: false,
      lazy: {
        checkInView: true,
        loadOnTransitionStart: true,
        loadPrevNext: false
      }
    });

    const gallery = new Swiper('[data-main-slider]', {
      slidesPerView: 1,
      speed: 1000,
      watchOverflow: true,
      thumbs: {
        swiper: thumbs,
      },
      navigation: {
        nextEl: '[data-main-slider] .swiper-button-next',
        prevEl: '[data-main-slider] .swiper-button-prev',
      },
      preloadImages: false,
      lazy: {
        checkInView: true,
        loadOnTransitionStart: true
      },
      zoom: {
        maxRatio: 2,
        zoomedSlideClass: '-zoomed'
      }
    });

    // Ajusta troca de thumbs
    window.addEventListener('click', (event) => {
      const element = event.target;

      if (element.getAttribute('data-image-thumb') != null) {
        let slideIndex = 0;
        const allVisibleThumbs = document.querySelectorAll('[data-image-thumb].-active, [data-image-thumb].image-without-sku');

        for (let index = 0; index < allVisibleThumbs.length; index++) {
          const thumb = allVisibleThumbs[index];
          if (thumb === element) {
            slideIndex = index;
            break;
          }
        }

        const allThumbs = document.querySelectorAll('[data-image-thumb]');
        allThumbs.forEach(thumb => thumb.classList.remove('-selected'))
        element.classList.add('-selected');
        
        gallery.slideTo(slideIndex);
      }
    });

    // Ajusta acompanhamento do mouse do zoom no desktop
    if (window.innerWidth > 991) {
      gallery.on('slideChangeTransitionEnd', () => {
        gallery.zoom.out();
        gallery.slides.forEach(slide => { slide.classList.remove('-zoomed')})
      })
      gallery.slides.forEach(slide => {
        slide.addEventListener('mousemove', event => {
          if (slide.classList.contains('-zoomed')) {
            const swiperEl = document.querySelector('[data-main-slider]');
            const zoomLevel = gallery.zoom.scale;
            const zoomContainer = slide.querySelector('.swiper-zoom-container');

            const maxX = ((zoomContainer.clientWidth * zoomLevel) - slide.clientWidth) / 2;
            const maxY = ((zoomContainer.clientHeight * zoomLevel) - slide.clientHeight) / 2;
            const mouseX = (event.clientX - swiperEl.getBoundingClientRect().left) - (slide.clientWidth / 2);
            const mouseY = (event.clientY - swiperEl.getBoundingClientRect().top) - (slide.clientHeight / 2);

            let moveX = mouseX * zoomLevel * -1;
            let moveY = mouseY * zoomLevel * -1;

            if (moveX > maxX) moveX = maxX;
            if (moveX < maxX * -1) moveX = maxX * -1;
            if (moveY > maxY) moveY = maxY;
            if (moveY < maxY * -1) moveY = maxY * -1;

            zoomContainer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0px)`
          }
        })
      })
    }

    // Salva instâncias dos swipers para uso por outros componentes
    window.sliderProduct.push(gallery);
    window.sliderProduct.push(thumbs);
  },

  setDescriptionTabs: function() {
    const descriptionTabs = document.querySelectorAll('[data-description-tab]');

    if (descriptionTabs.length > 0) descriptionTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tab.classList.toggle('-open');
        const contentWrapper = tab.parentElement.querySelector('.tab-content');
        const content = contentWrapper.querySelector('.text');
        slideToggle(contentWrapper, content)
      })
    })
  },

  setRelatedProducts: function() {
    const sections = document.querySelectorAll('[data-related-products]');

    sections.forEach(section => {
      const swiper = section.querySelector('.swiper');
      const prev = section.querySelector('.swiper-button-prev');
      const next = section.querySelector('.swiper-button-next');

      const relatedProducts = new Swiper(swiper, {
        slidesPerView: 1,
        spaceBetween: 10,
        watchOverflow: true,
        navigation: {
          prevEl: prev,
          nextEl: next,
          disabledClass: '-disabled'
        },
        preloadImages: false,
        lazy: {
          checkInView: true,
          loadPrevNext: false,
          loadOnTransitionStart: true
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

  setPopupSizes: function() {
    const popup = document.querySelector('[data-size-popup]');
    const togglers = document.querySelectorAll('[data-toggle-sizes]');

    if (popup != null && togglers.length > 0) {
      togglers.forEach(button => {
        button.addEventListener('click', () => {
          console.log('click')
          popup.classList.toggle('-active')
        })
      })
    }
  },
 
  init: function () {
    this.showFirstImages();
    this.setGallery();
    this.setDescriptionTabs();
    FormNotify.init();
    Shipping.init();
    this.setRelatedProducts();
    this.setPopupSizes();
  },
};

export default Product;
