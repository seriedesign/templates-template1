import Webforms from './common/webforms';
import Header from './common/header';
import MenuMobile from './common/menuMobile';
import CartDrawer from './common/cartDrawer';
import ProductPurchase from './components/productPurchase';

import { setNewsletterPopup } from './components/vndaComponents';

// ==========================================
// Inicialização
// ==========================================
console.log('%cVnda - Tecnologia em Ecommerce', 'color: #f88d5b; font-size: 15px; font-family: "Verdana", sans-serif; font-weight: bold;');

window.addEventListener('DOMContentLoaded', () => {
  Header.init();
  CartDrawer.init();
  Webforms.init();
  ProductPurchase.init()
  if (window.innerWidth < 992) MenuMobile.init()

  const interval = setInterval(() => {
    if (Vnda && Vnda.Component && Vnda.Component.NewsletterPopup) {
      setNewsletterPopup();
      clearInterval(interval);
    }
  }, 1000)
});
