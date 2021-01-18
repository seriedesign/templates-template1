const captureWebsite = require('../cadastros/node_modules/capture-website');

const options = {
  fullPage: true,
  overwrite: true,
  timeout: 20,
  delay: 5,
  scaleFactor: 1,
  disableAnimations: true,
  hideElements: ['[data-popup-newsletter]'], // caso tenha alguma popup sobre o layout que precise esconder
  scripts: [
    'AOS.init({ disable: true });',
    'lazyLoadInstance.update();',
    'var swiperHomeProdutos = new Swiper (`.swiper-home-produtos-1`, {direction: "horizontal",spaceBetween: 10, slidesPerView: 3, autoplay: {delay: 6000,},navigation: {nextEl: ".swiper-home-produtos-next",prevEl: ".swiper-home-produtos-prev"})'
  ]
};

const items = [
  ['https://template1.vnda.com.br/', 'layout'],
  ['https://template1.vnda.com.br/', 'home'],
  ['https://template1.vnda.com.br/botas', 'tag'],
  ['https://template1.vnda.com.br/produto/nome-do-produto-26', 'produto'],
  ['https://template1.vnda.com.br/p/atendimento', 'atendimento'],
  ['https://template1.vnda.com.br/p/onde-encontrar', 'ondeencontrar'],
  ['https://template1.vnda.com.br/p/pagina-padrao', 'default'],
  ['https://template1.vnda.com.br/p/sobre', 'sobre']
];

(async () => {
  await Promise.all(items.map(([url, filename]) => {
    return captureWebsite.file(url, `./assets/images/prints/${filename}.png`, options);
  }));
})();
