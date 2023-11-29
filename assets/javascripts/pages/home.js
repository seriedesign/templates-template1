import setFullbanner from './home/fullbanner';
import setCarousel from '../components/carousel';
//addImports

const Home = {
  init: function () {
    setFullbanner()
setCarousel();
//calls
  },
};

window.addEventListener('DOMContentLoaded', () => {
  Home.init()
})
