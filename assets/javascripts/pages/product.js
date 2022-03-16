import Zoom from '../components/zoom.min.js';

import FormNotify from '../components/formNotify';
import Shipping from '../components/shipping';
import Store from '../components/store';
import Variants from '../components/variants';
import ProductsSwiper from '../components/productsSwiper';

import { validateQuantity, getClearNumber } from '../components/utilities';

import Swiper, { Navigation } from 'swiper';
Swiper.use([Navigation]);

window.sliderProduct = []

const Product = {
  $sectionProduct: $('[data-section-product]'),
  $wrapperImages: $('[data-section-product]').find('[data-product-images]'),
  $sliderProduct: $('[data-section-product]').find('[data-product-images] [data-main-slider]'),
  $thumbsProduct: $('[data-section-product]').find('[data-product-images] [data-slider-thumbs]'),
  /* 
    Exibe as primeiras imagens do produto
    ** Importante para quando houver imagem por sku **
  */
  showFirstImages: function () {
    var _this = this;
    var variants = vnda.variants.all();
    var $imagesWithoutSkus = _this.$sliderProduct.find('.image-without-sku');
    var $thumbsWithoutSkus = _this.$thumbsProduct.find('.image-without-sku');

    if ($imagesWithoutSkus.length > 0) {
      /* 
        Todas as imagens sem skus são exibidas sempre
      */

      $imagesWithoutSkus.removeClass('inactive').addClass('active');

      $thumbsWithoutSkus.removeClass('inactive').addClass('active');
    } else {
      /* 
        Percorre todas as variantes
      */
      for (var i = 0; i < variants.length; i++) {
        if (variants[i].main) {
          //console.info(variants[i]);

          // Procura a imagem que contém o sku e a exibe
          _this.$sliderProduct
            .find('[data-image][data-skus-image*="' + variants[i].sku + '"]')
            .addClass('active')
            .removeClass('inactive');

          _this.$thumbsProduct
            .find(
              '[data-image-thumb][data-skus-image*="' + variants[i].sku + '"]'
            )
            .addClass('active')
            .removeClass('inactive');
        }
      }
    }
  },
  setGallery: function () {
    var _this = this;
    var qtdImages = _this.$sliderProduct.find('[data-image]').length;

    if (qtdImages <= 1) {
      _this.$wrapperImages.addClass('without-thumbs');
    } else {
      _this.$wrapperImages.removeClass('without-thumbs');
    }

    var gallery = new Swiper('.swiper[data-main-slider]', {
      slidesPerView: 1,
      spaceBetween: 0,
      watchOverflow: true,
      simulateTouch: false,
      navigation: {
        nextEl: '.swiper[data-main-slider] .swiper-button-next',
        prevEl: '.swiper[data-main-slider] .swiper-button-prev',
      },
    });

    var galleryThumbs = new Swiper('.swiper[data-slider-thumbs]', {
      spaceBetween: 10,
      slidesPerView: 5,
      freeMode: true,
      watchSlidesVisibility: true,
      watchSlidesProgress: true,
      simulateTouch: true,
      watchOverflow: true,
      direction: 'vertical',
      navigation: {
        nextEl: '.swiper[data-slider-thumbs] .swiper-button-next',
        prevEl: '.swiper[data-slider-thumbs] .swiper-button-prev',
      },
    });

    window.sliderProduct.push(gallery);

    $(document).on('click', '[data-image-thumb]:visible', function () {
      gallery.slideTo($(this).index('[data-image-thumb]:visible'))
    });
  },
  setQuantityProduct: function () {
    var quantityInput = document.querySelectorAll('[data-quantity-selector]');

    if (quantityInput) {
      // console.log('1oieeeee entrouu');
      $(document).on(
        'click',
        '[data-quantity-selector] [data-plus-quantity]',
        function () {
          var $box = $(this).closest('[data-quantity-selector]');
          var $input = $box.find('input[name="quantity"]');
          var val = $input.val();

          console.log('maisssss');

          if (validateQuantity(val)) {
            var clearNumber = getClearNumber(val);
            $input.val(parseInt(clearNumber) + 1);
          }
        }
      );

      $(document).on(
        'click',
        '[data-quantity-selector] [data-minus-quantity]',
        function () {
          var $box = $(this).closest('[data-quantity-selector]');
          var $input = $box.find('input[name="quantity"]');
          var val = $input.val();

          console.log('menosssss');

          if (validateQuantity(val)) {
            var clearNumber = getClearNumber(val);
            if (parseInt(clearNumber) - 1 > 0) {
              $input.val(parseInt(clearNumber) - 1);
            }
          }
        }
      );
    }
  },
  setProductTabs: function() {
    // Se descomentar essa parte a primeira tab iniciará aberta
    // var  tabContainer = $('[open-tab]').first().closest(".tab-container")
    // var tabContent = $(tabContainer).first().find(".content")
    // var btnSpan = $('[open-tab]').first().find("span");

    // $(tabContent).slideToggle();
    // $(btnSpan).toggleClass("open");

    $('[open-tab]').on('click', function() {
      var  tabContainer = $(this).closest(".tab-container")
      var tabContent = $(tabContainer).find(".content")
      var btnSpan = $(this).find("span");

      $(tabContent).slideToggle();
      $(btnSpan).toggleClass("open");
    })
  },
  init: function () {
    this.showFirstImages();
    this.setGallery();
    this.setQuantityProduct();
    this.setProductTabs();
    Variants.init();
    ProductsSwiper();
    FormNotify.init();
    Shipping.init();

    var mzOptions = {
      expand: 'off', 
      zoomOn: 'click',
      zoomPosition: 'inner', 
      expandZoomMode: 'off',
      textHoverZoomHint: '',
      textClickZoomHint: 'Clique para dar zoom'
    };
    var mzMobileOptions = {
      zoomWidth: 30, 
      zoomOn: 'click', 
      zoomPosition: 'inner', 
      expand: 'off', 
      expandZoomMode: 'off',
      textClickZoomHint: 'Dois toques para o zoom'
    };

    $(document).on('submit', '[data-form-product]', function (event) {
        event.preventDefault();

        var $form = $(this);
        var $parent = $form.closest('[data-box-produto]');

        var $btnComprar = $parent.find('[data-action="add-cart"]');

        var respValidated = Store.validateFormProduct($form);
        var $boxResponse = $parent.find('.msg-response');

        if (respValidated.validated) {
          Store.addItem($form, $parent);
        } else {
          //console.info('não foi');
          Store.setRespValidateProduct(respValidated, $form, $boxResponse);
        }
      }
    );
  },
};

export default Product;
