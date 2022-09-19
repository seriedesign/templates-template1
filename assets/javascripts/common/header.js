const Header = {
  handleMenuImages: function() {
    // carrega as imagens dos menus somente quando dá hover no menu
    const menus = document.querySelectorAll('.menu-desktop .item');

    if (menus.length > 0) menus.forEach(menu => {
      menu.addEventListener('mouseenter', () => {
        const images = document.querySelectorAll('[data-src]');

        if (images.length > 0) images.forEach(image => {
          image.setAttribute('src', image.getAttribute('data-src'));
          image.classList.add('lazy')
          image.classList.add('loaded')
          image.removeAttribute('data-src')
        })
      })
    })


  },

  init: function() {
    this.handleMenuImages()
  }

}

export default Header
