import Webforms from './common/webforms';
import MenuMobile from './common/menuMobile';
import HeaderCart from './common/headerCart';
import Popup from './components/popup';

import { getPriceProd } from './components/utilities';

const page = document.querySelector('body').getAttribute('data-page');

// ==========================================
// Inicialização
// ==========================================
console.log('%cVnda - Tecnologia em Ecommerce', 'color: #f88d5b; font-size: 15px; font-family: "Verdana", sans-serif; font-weight: bold;');

window.addEventListener('DOMContentLoaded', () => {
  MenuMobile();
  Popup.init();
  getPriceProd();
  HeaderCart.init();
  Webforms.init();

  $('[data-label-input]').on('focus', 'input, textarea, select', function () {
    var $field = $(this).closest('[data-label-input]');
    var $label = $field.find('label');

    $label.addClass('on-focus');
  });

  $('[data-label-input]').on('blur', 'input, textarea, select', function () {
    var $field = $(this).closest('[data-label-input]');
    var $label = $field.find('label');

    $label.removeClass('on-focus');
  });

  $('[data-label-input]').on(
    'change',
    'input, textarea, select',
    function () {
      var $field = $(this).closest('[data-label-input]');
      var $label = $field.find('label');

      $field.removeClass('invalid');
      $field.removeClass('valid');

      if ($(this).val() != '') {
        $label.addClass('not-empty');
      } else {
        $label.removeClass('not-empty');
      }
    }
  );

  if (page == 'home') {
    import('./pages/home')
      .then(({ default: Home }) => { Home.init() })
      .catch(error => { console.error(error) })
  }

  if (page == 'product') {
    import('./pages/product')
      .then(({ default: Product }) => { Product.init() })
      .catch(error => { console.error(error) })
  }
  
  if (page == 'tag') {
    import('./pages/tag')
      .then(({ default: Tag }) => { Tag.init() })
      .catch(error => { console.error(error) })
  }
  
  if (page == 'login') {
    import('./pages/login')
      .then(({ default: LoginPage }) => { LoginPage.init() })
      .catch(error => { console.error(error) })
  }
});
