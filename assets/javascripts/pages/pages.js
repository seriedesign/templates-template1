import setFaq from './pages/faq';
import setTopBar from "../components/topBar";
import handleTermsTabs from './pages/abas';

const Page = {
  init: function () {
    var _this = this;

    setTopBar();
    setFaq()
    handleTermsTabs();

  },
};

window.addEventListener('DOMContentLoaded', () => {
  Page.init()
})
