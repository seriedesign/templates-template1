import { setFilters } from "../components/vndaComponents";

const Tag = {
  init: function () {
    setFilters();
  },
};

window.addEventListener('DOMContentLoaded', () => {
  Tag.init()
})
