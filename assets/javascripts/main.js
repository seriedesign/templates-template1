import Webforms from './common/webforms';
import Header from './common/header';
import MenuMobile from './common/menuMobile';
import CartDrawer from './common/cartDrawer';
import Popup from './components/popup';
import ProductPurchase from './components/productPurchase';

import { setLabels } from './components/utilities';
import { setNewsletterPopup } from './components/vndaComponents';

const page = document.querySelector('body').getAttribute('data-page');

// ==========================================
// Inicialização
// ==========================================
console.log('%cVnda - Tecnologia em Ecommerce', 'color: #f88d5b; font-size: 15px; font-family: "Verdana", sans-serif; font-weight: bold;');

window.addEventListener('DOMContentLoaded', () => {
  Header.init();
  Popup.init();
  CartDrawer.init();
  Webforms.init();
  setLabels();
  setNewsletterPopup();

  ProductPurchase.init()

  if (window.innerWidth < 992) MenuMobile.init()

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
    import('./pages/loginPage')
      .then(({ default: LoginPage }) => { LoginPage.init() })
      .catch(error => { console.error(error) })
  }

  if (page == 'page') {
    import('./pages/pages')
      .then(({ default: Pages }) => { Pages.init() })
      .catch(error => { console.error(error) })
  }
});
