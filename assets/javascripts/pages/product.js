import FormNotify from '../components/formNotify';
import Shipping from '../components/shipping';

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
          const images = Array.from(_this.sliderProduct.querySelectorAll('[data-image]'));
          const imagesWithSku = images.filter(image => {
            console.log("image...: ",image.getAttribute('data-skus-image'))
            if (image.getAttribute('data-skus-image').includes(variants[i].sku)) {
              return image
            }
          })

          imagesWithSku.forEach((image) => {
            image.classList.remove('-inactive');
            image.classList.add('-active');
          });

          const thumbs = Array.from(_this.thumbsProduct.querySelectorAll('[data-image-thumb]'));
          const thumbsWithSku = thumbs.filter(thumb => {
            console.log("thumb...: ",thumb.getAttribute('data-skus-image'))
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
    // Cria swipers thumb e principal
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
      watchSlidesProgress: true,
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

    // Troca de thumbs com clique nas thumbs. Considera imagens que são escondidas conforme variante ativa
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

    // Salva instâncias dos swipers para uso por outros componentes
    window.sliderProduct.push(gallery);
    if (Product.thumbsProduct != null) window.sliderProduct.push(thumbs);
  },

  setZoom: function() {

    const gallery = window.sliderProduct[0];

    // Adiciona acompanhamento do mouse ao zoom do Swiper, no Desktop
    if (window.innerWidth > 991) {

      // Zoom sem clique - descomentar caso precise de zoom no hover, e não no clique
      // Product.sliderProduct.classList.add('-hover-zoom');
      // Product.sliderProduct.addEventListener('mouseenter', () => { gallery.zoom.in() })
      // Product.sliderProduct.addEventListener('mouseleave', () => { gallery.zoom.out() })

      // Ao trocar de slide, remove o zoom de qualquer slide que possa ter ele
      gallery.on('slideChangeTransitionEnd', () => {
        gallery.zoom.out();
        gallery.slides.forEach(slide => { slide.classList.remove('-zoomed') })
      })

      // Ação que acompanha o movimento do mouse por cima do slide
      gallery.slides.forEach(slide => {
        slide.addEventListener('mousemove', event => {
          if (slide.classList.contains('-zoomed')) {
            const swiperEl = document.querySelector('[data-main-slider]');
            const zoomContainer = slide.querySelector('.swiper-zoom-container');
            const zoomedImage = slide.querySelector('.swiper-zoom-target');

            // Utiliza o container pra calcular o percentual de moviento do mouse na superfície do swiper
            // z=0 y=0 é o centro, o máximo que cada eixo movimenta é até 50%
            const middleX = zoomContainer.clientWidth / 2;
            const middleY = zoomContainer.clientHeight / 2;
            const mouseX = (event.clientX - swiperEl.getBoundingClientRect().left) - middleX;
            const mouseY = (event.clientY - swiperEl.getBoundingClientRect().top) - middleY;
            const percentX = (mouseX * 100 / middleX) / 2;
            const percentY = (mouseY * 100 / middleY) / 2;

            // Com o percentual, calcula qual é o valor dele em pixels, com base na imagem ampliada.
            // Este valor é usado, inicialmente, para mover a imagem conforme o mouse move
            const imagePixelsX = zoomedImage.getBoundingClientRect().width * percentX / 100;
            const imagePixelsY = zoomedImage.getBoundingClientRect().height * percentY / 100;
            let moveX = imagePixelsX;
            let moveY = imagePixelsY;

            // Limitador, não deixa a imagem passar da área máxima dela fora do container
            const limitX = (zoomedImage.getBoundingClientRect().width - zoomContainer.clientWidth) / 2;
            const limitY = (zoomedImage.getBoundingClientRect().height - zoomContainer.clientHeight) / 2;

            if (moveX > limitX) moveX = limitX;
            if (moveX < limitX * -1) moveX = limitX * -1;

            if (moveY > limitY) moveY = limitY;
            if (moveY < limitY * -1) moveY = limitY * -1;

            // Modifica a direção do trajeto, com base na posição do mouse
            //direção esquerda/topo == negativo || direção direita/baixo = positivo
            if (mouseX < middleX) moveX = moveX * -1;
            if (mouseY < middleY) moveY = moveY * -1;

            zoomContainer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0px)`
          }
        })
      })
    }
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
    this.setZoom();
    this.setDescriptionTabs();
    FormNotify.init();
    Shipping.init();
    this.setRelatedProducts();
    this.setPopupSizes();
  },
};

export default Product;
