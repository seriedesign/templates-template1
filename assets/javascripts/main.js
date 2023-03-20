import Webforms from './common/webforms';
import Header from './common/header';
import MenuMobile from './common/menuMobile';
import CartDrawer from './common/cartDrawer';
import ProductPurchase from './components/productPurchase';

import { NewsletterComponent, PriceComponent } from './components/vndaComponents';

window.lazyLoadOptions = {
  elements_selector: ".lazy",
  threshold: (window.innerWidth < 1024) ? 400 : 700
};

window.addEventListener("LazyLoad::Initialized", event => {
  window.lazyLoadInstance = event.detail.instance
}, false);

// ==========================================
// Inicialização
// ==========================================
console.log('%cVnda - Tecnologia em Ecommerce', 'color: #f88d5b; font-size: 15px; font-family: "Verdana", sans-serif; font-weight: bold;');

window.addEventListener('DOMContentLoaded', () => {
  Header.init()
  CartDrawer.init()
  Webforms.init()
  PriceComponent.init()
  ProductPurchase.init()
  NewsletterComponent.init()
  if (window.innerWidth < 992) MenuMobile.init()
});
