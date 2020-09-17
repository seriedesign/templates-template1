var $window = $(window);
var $body = $('body');
var page = $body.data('page');
var $header = $('#header');
var $wrapper = $('#wrapper');
var spaceToHeaderFixed;
var language = $('html').attr('lang');
var timeTransitionDefault = 350;
var texts = [];

texts['pt-BR'] = {
  quantity: 'quantidade',
  price: 'preço',
  cart_empty: 'O seu carrinho está vazio',
  go_product: 'Ir para a página do produto',
  btn_edit_cart: 'Editar pedido',
  btn_checkout: 'Finalizar pedido',
  btn_success: 'Adicionado!',
  errorsTxt: {
    withoutSku: 'Selecione um atributo para o produto'
  }
};

function getText (key, subKey) {
  if (typeof subKey == 'undefined') {
    return texts[language][key];
  } else {
    return texts[language][key][subKey];
  }
}

var store = {
  config: {
    // Seletor do botão de comprar
    selectorBtnBuy: '[data-action="add-cart"]',
    // Seletor do elemento que engloba um produto
    selectorWrapperProduct: '[data-box-produto]',
    selectorFormProduct: '[data-form-product]',
    // Se a store tem versão internacional ou não
    hasInternacionalVersion: false,
    errorsTxt: {
      withoutSku: getText('errorsTxt', 'withoutSku'),
    },
    // configuração de comportamento ao add um produto
    addToCartOpenCartpopup: true,
    addToCartOpenCartpopupMobile: true,
    cartCount: {
      selector: '[data-cart-count]',
      attr: '[data-cart-count-attr]',
      text: '[data-cart-item-text]',
      textLabel: '[data-cart-item-text-label]',
    }
  },
  formatMoney: function (value) {
    // FORMATA UM VALOR
    return "R$ " + value.toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+\,)/g, "$1.");
  },
  validateQuantity: function (_val) {
    // VALIDA SE A QUANTIDADE INFORMADA É UM NÚMERO
    if (!isNaN(_val)) {
      if (parseInt(_val) > 0) {
        return true;
      }
    }

    return false;
  },
  getClearNumber: function (_val) {
    // RETORNA UM NÚMERO LIMPO COMO INT
    if (!isNaN(_val)) {
      clearNumber = parseInt(_val);

      return clearNumber;
    }

    return false;
  },
  validateFormProduct: function (_$form) {
    // VALIDA O FORM DE PRODUTO PARA VER SE O PRODUTO PODE SER ADICIONADO
    var $parent = _$form.closest('[data-box-produto]');
    var $btnComprar = _$form.find('[data-action="add-cart"]');
    var validated = true;
    var errorsTxt = [];

    if ($btnComprar.data('available') == 'false') {
      validated = false;
      errorsTxt.push('');
    } else {
      //  verifica se o sku foi selecionado
      if (_$form.find('[name="sku"]').val() == '') {
        validated = false;
        errorsTxt.push('Selecione um atributo para o produto');
      }

      //  verifica se a quantidade é válida
      console.log(_$form.find('input[name="quantity"]').val());
      if (_$form.find('input[name="quantity"]').val() <= 0) {
        console.log("qtd invalida");
        validated = false;
        errorsTxt.push('Quantidade indisponível');
      }
    }

    return {validated: validated, errors: errorsTxt};
  },
  setRespValidateProduct: function (_resp, _$form, _$boxResponse) {
    // var $boxResult = _$form.find('.resp-validate');
    var $boxResult = _$boxResponse;
    var htmlErrors = '';

    if (_resp.validated) {
      $boxResult.empty();

    } else {
      for (var i = _resp.errors.length - 1; i >= 0; i--) {
        htmlErrors += '<span class="msg error">' + _resp.errors[i] + '</span>';
      }

      $boxResult.html(htmlErrors);

      $('html,body').animate({
        scrollTop: $boxResult.offset().top + 100
      },'250');
    }
  },
  addItemResultDefault: function (_$form, _typeResult, _result, _$boxResponse) {
    var _this = this;
    if (_typeResult == 'produto-adicionado') {
      var $btnComprar = _$form.find(_this.config.selectorBtnBuy);

      console.log("addItemResultDefault");

      $btnComprar.addClass('success').html('Produto adicionado!');

      setTimeout(function () {
        // _$form.find('.msg-response').slideUp(350);
        $btnComprar.removeClass('success').html($btnComprar.data('text-available'));
      }, 3500);

      setTimeout(function () {
        window.location.href = urlCart;
      }, 150);

    } else if (_typeResult == 'erro-adicionar') {
      var errorText = JSON.parse(_result.responseText);

      if (typeof(_$boxResponse) != 'undefined' && _$boxResponse.length > 0) {
        $('html,body').animate({
          scrollTop: _$boxResponse.offset().top
        },'250');

        console.info(errorText);

        _$boxResponse.addClass('error');
        _$boxResponse.removeClass('success');

        _$boxResponse.find('span').html(errorText.error);
        _$boxResponse.slideDown(350);

        setTimeout(function () {
          _$boxResponse.slideUp(350);
        }, 3500);
      }
    }
  },
  addItem: function (_$form, _$parent, addItemResult) {
    var _this = this;
    var $btnComprar = _$parent.find('[data-action="add-cart"]');
    var urlAdd = '/carrinho/adicionar';
    var urlUpdate = '/carrinho';
    var url = urlAdd;
    var form = _$form.serialize();
    var $boxResponse = _$parent.find('[data-form-product] .msg-response:not(.resp-validate)');

    console.info('addItem');
    console.info('addItem', _$form.serializeArray());

    if (!$btnComprar.hasClass('adding')) {
      $.ajax({
        url: url,
        type: 'POST',
        dataType: 'json',
        data: form,
        beforeSend: function () {
          $btnComprar.addClass('adding');
        }
      })
      .done(function(resp) {
        console.log("success");
        console.info(resp);

        if (typeof addItemResult == 'function') {
          addItemResult(_$form, 'produto-adicionado', resp, $boxResponse);
        } else {
          _this.addItemResultDefault(_$form, 'produto-adicionado', resp, $boxResponse);
        }
      })
      .fail(function(resp) {
        console.log("error");
        console.error(resp);
        console.error(resp.responseText);
        console.error(resp.responseText.error);

        if (typeof addItemResult == 'function') {
          addItemResult(_$form, 'erro-adicionar', resp, $boxResponse);
        } else {
          _this.addItemResultDefault(_$form, 'erro-adicionar', resp, $boxResponse);
        }
      })
      .always(function() {
        console.log("complete");
        $btnComprar.removeClass('adding');
      });
    }
  },
  deleteItem: function (_itemId, _$item, removeItemResult) {
    var _this = this;

    if (!_$item.hasClass('removing')) {
      $.ajax({
        url: '/carrinho',
        type: 'POST',
        dataType: 'json',
        data: {
          '_method': 'delete',
          'item_id': _itemId
        },
        beforeSend: function () {
          _$item.addClass('removing');
        }
      })
      .done(function(_cart) {
        console.log("success");

        if (typeof removeItemResult == 'function') {
          removeItemResult(_$item, _cart);
        }
      })
      .fail(function(error) {
        console.log("erro ao remover", error.responseText);
      })
      .always(function() {
        _$item.removeClass('removing');
      });
    }
  },
  setMsgResponse: function (_msg, _type, _$parent) {
    /*
      O tipo pode conter um dos 3 valores: success, warning, error ou CLEAR.
      O type CLEAR limpa as mensagens e faz sumir a mensagem
    */

    // Verifica se não há mais de uma mensagem
    // caso tenha, gera um html para cada mensagem
    if (Array.isArray(_msg)) {
      var msgArr = _msg;
      _msg = '';
      for (var i = msgArr.length - 1; i >= 0; i--) {
        _msg += '<span class="msg error">' + msgArr[i] + '</span>';
      }
    }

    _$parent
      .find('[data-msg-retorno]')
        .removeClass('success')
        .removeClass('warning')
        .removeClass('error');

    _$parent.find('[data-msg-retorno] [data-msg]').empty();

    if (_type != 'clear') {
      _$parent.find('[data-msg-retorno]').addClass(_type);
      _$parent.find('[data-msg-retorno] [data-msg]').html(_msg);
    }
  },
  updateCartCount: function (_itemsCount) {
    var _this = this;

    // $(_this.cartCount.selector).empty().text(_itemsCount);

    $(_this.config.cartCount.attr).data('cart-count-attr', _itemsCount);
    $(_this.config.cartCount.attr).attr('data-cart-count-attr', _itemsCount);

    $(_this.config.cartCount.text).html(_itemsCount);
    $(_this.config.cartCount.textLabel).html(_itemsCount > 1 ? 'itens' : 'item');
  },
  submitForm: function (_$form, _email, _callback) {

    if (typeof _email != 'undefined' && _email != '') {
      _$form.find('[name="reply_to"]').val(_email);
    } else {
      _$form.find('[name="reply_to"]').val(_$form.find('[name="email"]').val());
    }

    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: '/webform',
        type: 'POST',
        data: _$form.serialize(),
        beforeSend: function () {
          _$form.removeClass('error');
          _$form.addClass('sending');
        }
      })
      .done(function() {
        // console.info('foi');
        // store.setMsgResponse('Mensagem enviada com sucesso!', 'success', _$form);
        _$form.addClass('sended');
        _$form.find('[data-msg-retorno] [data-msg-success]').addClass('visible');
        _$form.find('[data-msg-retorno] [data-msg-error]').removeClass('visible');
        _$form.find("button[type=submit]").text('Enviado');

        setTimeout(function() {
          _$form.removeClass('sended');
          _$form.find("button[type=submit]").text('Enviar');
        }, 3500);

        _$form[0].reset();

        if (typeof _callback == 'function') {
          _callback('success');
        }
      })
      .fail(function() {
        // console.info('foi, mas deu ruim');
        _$form.addClass('error');
        _$form.find('[data-msg-retorno] [data-msg-success]').removeClass('visible');
        _$form.find('[data-msg-retorno] [data-msg-error]').addClass('visible');
        _$form.find("button[type=submit]").text('Falha ao enviar');

        setTimeout(function() {
          _$form.find("button[type=submit]").text('Enviar');
        }, 3500);

        if (typeof _callback == 'function') {
          _callback('error');
        }

        // store.setMsgResponse('Houve um problema ao enviar sua mensagem, tente novamente! Ou entre em contato conosco pelo telefone (21) 99644-6925 ', 'error', $form);
      })
      .always(function() {
        console.log("complete");
        _$form.removeClass('sending');
      });
    }
  },
  login: {
    validateLogin: function (_$form) {
      var validated = true;
      var errorsTxt = [];

      if (_$form.find('[name="email"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe seu email!');
      }

      if (_$form.find('[name="password"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe a senha!');
      }

      return {validated: validated, errors: errorsTxt};
    },
    validateRegister: function (_$form) {
      var validated = true;
      var errorsTxt = [];

      if (_$form.find('[name="email"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe seu email!');
      }

      if (_$form.find('[name="password"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe uma senha!');
      }

      if (_$form.find('[name="password"]').val() != '') {
        var pass = _$form.find('[name="password"]').val();
        var confirmationPass = _$form.find('[name="password_confirmation"]').val();

        if (pass != confirmationPass) {
          validated = false;
          errorsTxt.push('Senha e confirmação são diferentes!');
        }
      }

      return {validated: validated, errors: errorsTxt};
    },
    validateRecover: function (_$form) {
      var validated = true;
      var errorsTxt = [];

      if (_$form.find('[name="email"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe seu email!');
      }

      return {validated: validated, errors: errorsTxt};
    },
    logar: function (_$form) {
      if (!_$form.hasClass('sending')) {
        $.ajax({
          url: '/entrar',
          type: 'POST',
          dataType: "json",
          data: _$form.serialize(),
          beforeSend: function () {
            _$form.addClass('sending');
          }
        })
        .done(function(resp) {
          console.log("success", resp);

          if (resp.error) {
            store.setMsgResponse(resp.error, 'error', _$form);
          }

          if (resp.client) {
            window.location.href = resp.redirect_to;
          }
        })
        .fail(function(resp) {
          console.error("error", error.responseText);
        })
        .always(function() {
          console.log("complete");
          _$form.removeClass('sending');
        });
      }
    },
    recoverPassord: function (_$form) {
      if (!_$form.hasClass('sending')) {
        $.ajax({
          url: '/recuperar_senha',
          type: 'POST',
          dataType: "json",
          data: _$form.serialize(),
          beforeSend: function () {
            _$form.addClass('sending');
          }
        })
        .done(function(resp) {
          console.log("success", resp);

          if (resp.error) {
            store.setMsgResponse(resp.error, 'error', _$form);
          }

          if (resp.ok) {
            store.setMsgResponse(resp.ok, 'success', _$form);
          }

          /*if (resp.client) {
            window.location.href = resp.redirect_to;
          }*/
        })
        .fail(function(resp) {
          console.error("error", error.responseText);
        })
        .always(function() {
          console.log("complete");
          _$form.removeClass('sending');
        });
      }
    },
  },
}

var template_store = {
  setCarrosselProducts: function () {
    // Inicializa os carrosseis de produtos default
    $('[data-carrosel-produtos]').each(function(index, el) {

      // Pega a quantidade de itens que o carrossel contém
      var qtdItems = $(el).find('[data-item]').length;

      var swiperProductsCarousel = new Swiper($(el), {
        slidesPerView: 4,
        spaceBetween: 0,
        breakpoints: {
          325: {
            slidesPerView: 1,
          },
          520: {
            slidesPerView: 2,
          },
          991: {
            slidesPerView: 3,
          },
          1400: {
            slidesPerView: 4,
          },
        },
        mousewheel: {
          forceToAxis: true,
        },
        navigation: {
          nextEl: $(el).find('> .swiper-button-next'),
          prevEl: $(el).find('> .swiper-button-prev'),
        },
      });
    });
  },
  setMenuMobile: function () {
    $("#menu-mobile").mmenu(
      {
        slidingSubmenus: false,
        extensions: [
          "pagedim-black"
        ],
        navbar: {
          add: false
        }
      },
      {
        // configuration
        offCanvas: {
          pageSelector: "#wrapper"
        }
      });

    mmenu = $("#menu-mobile").data('mmenu');

    $('[data-action="open-menu-mobile"]').on('click', function (event) {
      event.preventDefault();

      if ($("#menu-mobile").hasClass('mm-opened')) {
        mmenu.close();
      } else {
        mmenu.open();
      }
    });
  },
  validateFormNewsletter: function (_$form) {
    var validated = true;
    var errorsTxt = [];

    if (_$form.find('[name="email-newsletter"]').val() == '') {
      validated = false;
      errorsTxt.push('Informe seu email!');
    }

    return { validated: validated, errors: errorsTxt };
  },
  addItemResult: function (_$form, _typeResult, _result, _$boxResponse) {
    var _this;

    if (_typeResult == 'produto-adicionado') {
      var $btnComprar = _$form.find(store.config.selectorBtnBuy);

      $btnComprar.addClass('success').html(getText(language));

      setTimeout(function () {
        // _$form.find('.msg-response').slideUp(350);
        $btnComprar.removeClass('success').html($btnComprar.data('text-available'));
      }, 3500);

      if ($body.width() > 768) {
        if (store.config.addToCartOpenCartpopup) {
          template_store.headerCart.loadCart(_result);
          template_store.headerCart.show();
        } else {
          setTimeout(function () {
            window.location.href = urlCart;
          }, 150);
        }
      } else {
        if (store.config.addToCartOpenCartpopupMobile) {
          template_store.headerCart.loadCart(_result);
          template_store.headerCart.show();
        } else {
          setTimeout(function () {
            window.location.href = urlCart;
          }, 150);
        }
      }

    } else if (_typeResult == 'erro-adicionar') {
      var errorText = JSON.parse(_result.responseText);

      if (typeof (_$boxResponse) != 'undefined' && _$boxResponse.length > 0) {
        $('html,body').animate({
          scrollTop: _$boxResponse.offset().top
        }, '250');

        console.info(errorText);

        _$boxResponse.addClass('error');
        _$boxResponse.removeClass('success');

        _$boxResponse.find('span').html(errorText.error);
        _$boxResponse.slideDown(350);

        setTimeout(function () {
          _$boxResponse.slideUp(350);
        }, 3500);
      }
    }
  },
  validateFormContato: function (_$form) {
    var validated = true;
    var errorsTxt = [];

    if (_$form.find('[name="email"]').val() == '') {
      validated = false;
      errorsTxt.push('Informe seu email!');
    }

    if (_$form.find('[name="nome"]').val() == '') {
      validated = false;
      errorsTxt.push('Informe seu nome');
    }

    if (_$form.find('[name="telefone"]').val() == '') {
      validated = false;
      errorsTxt.push('Informe seu nome');
    }

    if (_$form.find('[name="mensagem"]').val() == '') {
      validated = false;
      errorsTxt.push('Informe uma mensagem');
    }

    return { validated: validated, errors: errorsTxt };
  },
  headerCart: {
    loadCart: function (_cart) {
      var _this = this;
      var $boxCart = $('[data-cart-body]');

      vnda.loadCartPopup(function(html) {
        $boxCart.empty();
        $boxCart.append(html);
        store.updateCartCount(_cart.items_count);
      });
    },
    show: function () {
      var $boxCart = $('[data-cart-body]');

      $("html, body").animate({ scrollTop: 0 }, "slow");

      $boxCart.fadeIn(500, function() {
        $boxCart.addClass('active');
      });

      setTimeout(function () {
        $boxCart.fadeOut(500, function() {
          $boxCart.removeClass('active');
        });
      }, 5000);
    },
  },
  popup: {
    closePopup: function (_popup) {
      $('[data-popup="' + _popup + '"]').removeClass('active');
    },
    togglePopup: function (_popup) {
      $('.active[data-popup]').removeClass('active');

      if (_popup != '') {
        if ($('.active[data-popup]').length > 0) {
          setTimeout(function () {
            $('[data-popup="' + _popup + '"]').addClass('active');
          }, 350);
        } else {
          $('[data-popup="' + _popup + '"]').addClass('active');
        }
      }
    },
    init: function () {
      var _this = this;
      $(document).on('click', '[data-action="open-popup"]', function (event) {
        event.preventDefault();
        console.info('event open-opopup');
        var popup = $(this).data('popup');
        _this.togglePopup(popup);
      });


      $(document).on('click', '[data-action="close-popup"]', function (event) {
        event.preventDefault();
        console.info('event close-opopup');
        var popup = $(this).data('popup');
        _this.closePopup(popup);
      });

      $('[data-trigger-popup="cart"]').on('click', function(event) {
        event.preventDefault();
  
        if( !$('[data-popup="cart"]').hasClass('active') ) {
          $('[data-popup="cart"]').fadeOut();
          $('[data-popup="cart"]').removeClass('active');
        }
  
        if ( $(this).parent().data('cart-count-attr') > 0 ) {

          $('[data-popup="cart"]').fadeToggle();
          $('[data-popup="cart"]').toggleClass('active');

        } else {
          window.location.href = urlCart;
        }
      });
  
      $(document).on('click', function(event) {
        if ( !$(event.target).closest("[data-popup]").length ) {
          var popup = $("body").find(".popup.active");
  
          popup.fadeOut(500, function() {
            popup.removeClass('active');
          });
        }
      });
    }
  },
  home: {
    setFullbanner: function () {
      $('[data-slider-fullbanners]').each(function(index, el) {
        var $el = $(el);
        var qtdItems = $el.find('[data-item]').length;

        // $el.find('.slider').slick({
        //   slidesToShow: 1,
        //   slidesToScroll: 1,
        //   infinite: true,
        //   adaptiveHeight: true,
        //   arrows: true,
        //   dots: false,
        //   prevArrow: $(el).find('.prev-slide'),
        //   nextArrow: $(el).find('.next-slide')
        // });
      });
    },
    init: function () {
      var _this = this;

      console.info('home init');

      _this.setFullbanner();

      _this.navigateProducts();

      _this.pinsProduct();
    },
    pinsProduct:()=>{
      const pins = document.querySelectorAll('[data-pins]')

      const pinMe = (pin) => {
        pin.classList.contains('active')
        ?
        pin.classList.remove('active')
        :
        pin.classList.add('active')
      }

      pins.forEach((pin)=>{
        const product = pin.querySelector('.product');
        pin.addEventListener('click',()=>{
          pinMe(product);
        })
      })
    },
    navigateProducts: ()=>{
      
      const swipers = document.querySelectorAll('[data-swiper-body]');

      const removeNodeActive = (nodeElement) =>{
        nodeElement.forEach((el)=>{
          el.classList.remove('active')
        })
      }

      swipers.forEach((swip)=>{
        var mySwiperContainer = new Swiper(swip, {
          speed: 400,
          slidesPerView: 3,
          spaceBetween: 10,
          navigation: {
            nextEl: '.navigate-next',
            prevEl: '.navigate-prev',
          },
        })
      })

      const links = document.querySelectorAll('[data-swiper-head]')
      links.forEach((link)=>{
        link.addEventListener('click', ()=>{
          const name = link.getAttribute('name');
          const swip = Array.from(swipers).find(el => el.getAttribute('name') == name )
          removeNodeActive(swipers)
          removeNodeActive(links)
          swip.classList.add('active')
          link.classList.add('active')
        })
      })

    },
  },
  product: {
    $sectionProduct: $('[data-section-product]'),
    $wrapperImages: $('[data-section-product]').find('[data-product-images]'),
    $sliderProduct: $('[data-section-product]').find('[data-product-images] [data-main-slider]'),
    $thumbsProduct: $('[data-section-product]').find('[data-product-images] [data-slider-thumbs]'),
    sliderProduct: [],
    /* 
      Exibe as primeiras imagens do produto
      ** Importante para quando houver imagem por sku **
    */
    showFirstImages: function () {
      var _this = this;
      var variants = vnda.variants.all();
      var $imagesWithoutSkus = _this.$sliderProduct.find('.image-without-sku');
      var $thumbsWithoutSkus = _this.$thumbsProduct.find('.image-without-sku');

      if ($imagesWithoutSkus.length > 0) {

        /* 
          Todas as imagens sem skus são exibidas sempre
        */

        $imagesWithoutSkus
          .removeClass('inactive')
          .addClass('active');

        $thumbsWithoutSkus
          .removeClass('inactive')
          .addClass('active');
      } else {
        /* 
          Percorre todas as variantes
        */
        for (var i = 0; i < variants.length; i++) {
          if (variants[i].main) {
            console.info(variants[i]);

            // Procura a imagem que contém o sku e a exibe
            _this.$sliderProduct.find('[data-image][data-skus-image*="' + variants[i].sku + '"]')
              .addClass('active')
              .removeClass('inactive');

            _this.$thumbsProduct.find('[data-image-thumb][data-skus-image*="' + variants[i].sku + '"]')
              .addClass('active')
              .removeClass('inactive');
          }
        }
      }
    },
    setGallery: function () {
      var _this = this;
      var qtdImages = _this.$sliderProduct.find('[data-image]').length;
      
      if (qtdImages <= 6) {
        _this.$wrapperImages.addClass('without-thumbs');
      } else {
        _this.$wrapperImages.removeClass('without-thumbs');
      }
      
      var gallery = new Swiper(_this.$sliderProduct, {

        slidesPerView: 1,
        spaceBetween: 0,
        watchOverflow: true,
        //loop: true,
        simulateTouch: false,

        navigation: {
          nextEl: _this.$sliderProduct.parent().find('.button-next'),
          prevEl: _this.$sliderProduct.parent().find('.button-prev'),
        },
      });

      var galleryThumbs = new Swiper(_this.$thumbsProduct, {
        spaceBetween: 10,
        slidesPerView: 5,
        freeMode: true,
        watchSlidesVisibility: true,
        watchSlidesProgress: true,
        simulateTouch: true,
        direction: 'vertical',
        navigation: {
          nextEl: _this.$thumbsProduct.parent().find('.button-next'),
          prevEl: _this.$thumbsProduct.parent().find('.button-prev'),
        },
      })

      this.sliderProduct.push(gallery);

      $('[data-image-thumb]').on('click', function () {
        //console.log('oie');
        //console.log($(this).data('index'));
        gallery.slideTo($(this).data('index'));
      });
    },
    navigateBanners: ()=>{
      
      const nav = document.querySelectorAll('[data-nav-body]');

      const removeNodeActive = (nodeElement) =>{
        nodeElement.forEach((el)=>{
          el.classList.remove('active')
        })
      }

      const links = document.querySelectorAll('[data-nav-head]')
      links.forEach((link)=>{
        link.addEventListener('click', ()=>{
          const name = link.getAttribute('name');
          const swip = Array.from(nav).find(el => el.getAttribute('name') == name )
          removeNodeActive(nav)
          removeNodeActive(links)
          swip.classList.add('active')
          link.classList.add('active')
        })
      })

    },
    init: function () {
      var _this = this;

      _this.showFirstImages();
      _this.setGallery();
      _this.navigateBanners();
      $(document).on('submit', store.config.selectorFormProduct, function (event) {
        event.preventDefault();

        var $form = $(this);
        var $parent = $form.closest(store.config.selectorWrapperProduct);

        var $btnComprar = $parent.find(store.config.selectorBtnBuy);

        var respValidated = store.validateFormProduct($form);
        var $boxResponse = $parent.find('.msg-response');

        if (respValidated.validated) {
          store.addItem($form, $parent, function (_$form, _typeResult, _result, _$boxResponse) {
            template_store.addItemResult(_$form, _typeResult, _result, _$boxResponse);
          });
        } else {
          console.info('não foi');
          store.setRespValidateProduct(respValidated, $form, $boxResponse);
        }
      });

    }
  },
  login: {
    init: function () {
      $('[data-content-login]').each(function (index, el) {
        // Animação
        $(el).on('click', '[data-forget-password]', function (event) {
          event.preventDefault();
          $(el).find('.wrapper-form-login').animate({ height: 'toggle' }, 500);
          $(el).find('.wrapper-form-recover').animate({ height: 'toggle' }, 500);
        });

        $(el).on('click', '[data-forget-password-back]', function (event) {
          event.preventDefault();
          $(el).find('.wrapper-form-login').animate({ height: 'toggle' }, 500);
          $(el).find('.wrapper-form-recover').animate({ height: 'toggle' }, 500);
        });

        $(el).on('submit', '[data-form-login]', function (event) {
          event.preventDefault();

          var $form = $(this);
          var respValidated = store.login.validateLogin($form);

          if (respValidated.validated) {
            store.login.logar($form);
          } else {
            store.setMsgResponse(respValidated.errors, 'error', $(this));
          }
        });

        $(el).on('submit', '[data-form-register]', function (event) {
          event.preventDefault();

          var $form = $(this);
          var respValidated = store.login.validateRegister($form);

          if (respValidated.validated) {
            store.login.logar($form);
          } else {
            store.setMsgResponse(respValidated.errors, 'error', $(this));
          }
        });

        $(el).on('submit', '[data-form-recover]', function (event) {
          event.preventDefault();

          var $form = $(this);
          var respValidated = store.login.validateRecover($form);

          if (respValidated.validated) {
            store.login.recoverPassord($form);
          } else {
            store.setMsgResponse(respValidated.errors, 'error', $(this));
          }
        });
      });
    }
  },
  init: function () {
    var _this = this;
    
    _this.setMenuMobile();
    _this.setCarrosselProducts();
    _this.popup.init();
    _this.effects.dataAnimated();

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

    $('[data-label-input]').on('change', 'input, textarea, select', function () {
      var $field = $(this).closest('[data-label-input]');
      var $label = $field.find('label');

      $field.removeClass('invalid');
      $field.removeClass('valid');

      if ($(this).val() != '') {
        $label.addClass('not-empty');
      } else {
        $label.removeClass('not-empty');
      }
    });

    // ENVIO DE FORMULÁRIOS
    $('[data-webform]').on('submit', function (event) {
      event.preventDefault();

      var honeyPot = $(this).find('[name="honeypot"]');

      if (honeyPot.length > 0) {
        if (honeyPot.val() != '') {
          console.info('ROBOT DETECTED');
          return false;
        }
      }

      if ($(this).data('webform') == 'contato') {
        var respValidated = _this.validateFormContato($(this));
        var htmlErrors = '';

        console.info('FORM DE CONTATO', respValidated);

        if (respValidated.validated) {
          store.submitForm($(this), false, function () {
            store.setMsgResponse(false, 'clear', $(this));
          });
        } else {
          store.setMsgResponse(respValidated.errors, 'error', $(this));
        }

      } else if ($(this).data('webform') == 'newsletter') {
        var respValidated = _this.validateFormNewsletter($(this));
        var htmlErrors = '';

        console.info('FORM DE NEWSLETTER', respValidated);

        if (respValidated.validated) {
          store.submitForm($(this), false, function () {
            store.setMsgResponse(false, 'clear', $(this));
            showPromoCode();
          });
        } else {
          store.setMsgResponse(respValidated.errors, 'error', $(this));
        }

      } else {
        store.submitForm($(this));
      }
    });

    this.header.boxSearch();
    this.header.headerScroll();
    this.header.transformMenuClick();

  },
  header: {
    transformMenuClick: ()=>{
      const menu = document.querySelector('[data-transform-menu]');
      const popup = document.getElementById('transform-menu-popup')
      const add = () => {
        popup.classList.remove('active')
        menu.classList.remove('active')
      }
      const rem = () => {
        popup.classList.add('active')
        menu.classList.add('active')
      }
      menu.addEventListener('click', ()=>{
        popup.classList.contains('active')
        ?
        add()
        :
        rem()
      })

    },
    headerScroll: ()=>{
      const header = document.getElementById('header');
      
      const yesScroll = () =>{
        header.classList.add('_yes-scroll');
      }
      const notScroll = () =>{
        header.classList.remove('_yes-scroll');
        remActiveMenuTransform()
      }
      const remActiveMenuTransform = () =>{
        document.getElementById('transform-menu-popup').classList.remove('active');
        document.querySelector('[data-transform-menu]').classList.remove('active');
      }
      window.innerWidth > 700 && (
        window.addEventListener('scroll', ()=>{
          window.scrollY > 0 
          ?
          (yesScroll())
          :
          (notScroll())
        })
      )

    },
    boxSearch: ()=>{
      const search = document.querySelectorAll('[data-box-search]');
      const popup = document.getElementById('search-popup');
      const input = document.getElementById('input-search');
      const close = document.getElementById('close-popup');
      
      close.addEventListener('click', ()=>{
        popup.classList.remove('active');
      })
      search.forEach((s)=>{
        s.addEventListener('click',()=> {
          popup.classList.add('active');
          input.focus();
        })
      })
    }
  },
  effects:{
      dataAnimated: function(){
        // -----------------------------------------
        // VERIFICAÇÃO ELEMENTO VISIVEL EM TELA
        // -----------------------------------------
        // adicionar atributo data-animated no elemento
        // classe -visible adicionada quando elemento fica em tela
        const animatedElements = document.querySelectorAll('[data-animated]');
        function isInViewport($element, $percentVisible) {
          let rect = $element.getBoundingClientRect();
          let windowHeight = (window.innerHeight || document.documentElement.clientHeight);
          const percentFromTop = Math.floor(100 - (((rect.top >= 0 ? 0 : rect.top) / +-(rect.height / 1)) * 100));
          const percentToBottom = Math.floor(100 - ((rect.bottom - windowHeight) / rect.height) * 100);
          return percentFromTop < $percentVisible || percentToBottom > $percentVisible;
        };
        if (animatedElements.length > 0) {
          setInterval(() => {
            animatedElements.forEach($element => {
              if(isInViewport($element, 10)) {
                $element.classList.add('-visible');
              }else{
                // $element.classList.remove('-visible');
              }
            })
          }, 300)
        }
    },
  },
}

var instagram = {
  qtdPostsInstagram: 5,
  boxPosts: $('[data-posts-instagram]'),
  // accessToken: '512049354.4b543b6.a46c5aa92e944162ab8cd83cf9f0316f',
  accessToken: $('[data-posts-instagram]').data('token-instagram'),
  urlInsta: 'https://api.instagram.com/v1/users/self/media/recent',
  username: 'territorionacional',
  posts: [],
  getPostsFromApi: function (callback) {
    var _this = this;

    $.ajax({
      url: _this.urlInsta,
      type: 'get',
      dataType: 'jsonp',
      data: {
        access_token: _this.accessToken,
        count: _this.qtdPostsInstagram
      },
    })
      .done(function (_resp) {
        callback(_resp);
      })
      .fail(function (_error) {
        console.error(_error.responseText);
      });
  },
  getPosts: function (callback) {
    var _this = this;

    if (localStorage.instagramCache && _this.validateCache()) {
      // console.log("existe cache e ele é válido");

      var data = _this.fetchFromCache();

      _this.posts = data.posts;

      _this.renderPosts();

    } else {
      // console.log("nao existe cache");

      _this.getPostsFromApi(function (_resp) {
        _this.posts = _resp.data;

        var cache = {};
        cache.posts = _resp.data;
        cache.expires = _this.setValid();
        localStorage.setItem('instagramCache', JSON.stringify(cache));

        _this.renderPosts();
      });
    }
  },
  initSlider: function () {
    var $slide = this.boxPosts;

    // $slide.find('.slider').slick({
    //   infinite: true,
    //   arrows: false,
    //   slidesToShow: 5,
    //   slidesToScroll: 5,
    //   responsive: [
    //     {
    //       breakpoint: 400,
    //       settings: {
    //         slidesToShow: 1,
    //         slidesToScroll: 1,
    //       }
    //     },
    //     {
    //       breakpoint: 800,
    //       settings: {
    //         slidesToShow: 2,
    //         slidesToScroll: 2,
    //       }
    //     }
    //   ]
    // });
  },
  renderPosts: function () {
    var _this = this;
    var htmlPosts = '';
    var $boxPosts = _this.boxPosts;

    if (typeof _this.posts != 'undefined') {

      for (var i = 0; i < _this.posts.length; i++) {

        var altImg;

        if (_this.posts[i].caption != null && _this.posts[i].caption != '') {
          altImg = _this.posts[i].caption.text;
        } else {
          altImg = '';
        }

        htmlPosts += '' +
          '<div class="item">' +
            '<div class="post-item post-image" data-post-index="' + i + '" data-item>' +
              // '<a class="image" style="background-image: url(//placehold.it/400x400)" title="" href="#" target="_blank" title="Visitar o instagram">'+
              '<a class="image" title="' + altImg + '" href="' + _this.posts[i].link + '" target="_blank" title="Visitar o instagram">' +
                '<img src="' + _this.posts[i].images.low_resolution.url + '" alt="' + altImg + '">' +
              // '<img src="//placehold.it/400x400" alt="">'+
              '</a>' +
            '</div>' +
          '</div>';
      }


      // var cache = {};
      // cache.data = htmlPosts;
      // cache.expires = _this.setValid();
      // localStorage.setItem("instagramCache", JSON.stringify(cache));
      $boxPosts.find('.slider').empty();
      $boxPosts.find('.slider').html(htmlPosts);

      // _this.initSlider();
    } else {
      console.error('Instagram not worked');
      $boxPosts.closest('[data-section-instagram]').addClass('hidden');
    }
  },
  setValid: function () {
    var date = new Date();
    date.setDate(date.getDate() + 1);

    var formattedDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
    return formattedDate;
  },
  todayDate: function () {
    var date = new Date();
    var formattedDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
    return formattedDate;
  },
  fetchFromCache: function () {
    var cache = JSON.parse(localStorage.instagramCache);
    return cache;
  },
  dateDiffInDays: function (a, b) {
    var _MS_PER_DAY = 1000 * 60 * 60 * 24;
    var utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    var utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

    return Math.floor((utc2 - utc1) / _MS_PER_DAY);
  },
  validateCache: function () {

    var cache = JSON.parse(localStorage.instagramCache);
    var today = this.todayDate();

    // console.log(cache.expires)
    // console.log(today)
    var a = new Date(today),
      b = new Date(cache.expires),
      difference = this.dateDiffInDays(a, b);

    // console.log(difference);

    if (difference > 0) {
      return true;
    } else {
      return false;
    }
  },
  init: function () {
    var _this = this;

    // console.info('init instagram');

    if (_this.boxPosts.length > 0) {
      // console.info('carrega o instagram');

      _this.boxPosts.each(function (index, el) {
        _this.getPosts(function () {
          _this.renderPosts();
        });
      });

      /*if (localStorage.instagramCache) {
        console.log("existe cache");

        if (_this.validateCache()) {
          console.log("cache valido");

          _this.fetchFromCache();
        } else {
            console.log("cache invalido");

          _this.getPosts(function () {
            _this.renderPosts();
          });
        }
      } else {
        console.log("nao existe cache");

        _this.getPosts(function () {
          _this.renderPosts();
        });
      }*/
    }
  }
}

$(function (){
  template_store.init();
  
  instagram.init();

  if (page == 'home') {
    template_store.home.init();
  }

  if (page == 'product') {
    template_store.product.init();
  }

  if (page == 'tag') {

  }

  if (page == 'login') {
    template_store.login.init();
  }
});


console.log('%c V' + '%cnda ' + '%c- Tecnologia em e-commerce', 'color: #b24c19; font-size: 45px;', 'color: #f88d5b; font-size: 45px;', 'color: #000; font-size: 25px;');


// Instanciando o lazyload de forma assíncrona

(function() {
  function logElementEvent(eventName, element) {
    console.log(
      Date.now(),
      eventName,
      element.getAttribute("data-src")
    );
  }
  var callback_loaded = function(element) {
    logElementEvent("👍 LOADED", element);
  };
  var callback_error = function(element) {
    logElementEvent("💀 ERROR", element);
  };

  window.lazyLoadOptions = {	
    elements_selector: ".lazy",	
    callback_loaded: callback_loaded,
    callback_error: callback_error
  };
  
  window.addEventListener('LazyLoad::Initialized', function (event) {	
    window.lazyLoadInstance = event.detail.instance;	
  }, false);
})();
