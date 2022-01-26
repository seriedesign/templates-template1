import Mmenu from 'mmenu-js';

const MenuMobile = {
  init: function() {
    $('#menu-mobile').mmenu(
      {
        slidingSubmenus: true,
        extensions: ['pagedim-black', 'position-front'],
        navbar: {
          add: true,
        },
      },
      {
        offCanvas: {
          pageSelector: '#wrapper',
        },
      }
    );
    var mmenu = $('#menu-mobile').data('mmenu');
    $('[data-action="open-menu-mobile"]').on('click', function (event) {
      event.preventDefault();
      if ($('#menu-mobile').hasClass('mm-opened')) {
        mmenu.close();
      } else {
        mmenu.open();
      }
    });
  }
}

export default MenuMobile;
