import { setMsgResponse } from '../components/utilities';

// ===============================================================
// Envio padrão dos Webforms
// ===============================================================
const webforms = {
  submitForm: function(_$form, _email, _callback) {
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
        },
      })
      .done(function () {
        // console.info('foi');
        // setMsgResponse('Mensagem enviada com sucesso!', 'success', _$form);
        _$form.addClass('sended');
        _$form
          .find('[data-msg-retorno] [data-msg-success]')
          .addClass('visible');
        _$form
          .find('[data-msg-retorno] [data-msg-error]')
          .removeClass('visible');
        _$form.find('button[type=submit]').text('Enviado');

        setTimeout(function () {
          _$form.removeClass('sended');
          _$form.find('button[type=submit]').text('Enviar');
        }, 3500);

        _$form[0].reset();

        if (typeof _callback == 'function') {
          _callback('success');
        }
      })
      .fail(function () {
        // console.info('foi, mas deu ruim');
        _$form.addClass('error');
        _$form
          .find('[data-msg-retorno] [data-msg-success]')
          .removeClass('visible');
        _$form
          .find('[data-msg-retorno] [data-msg-error]')
          .addClass('visible');
        _$form.find('button[type=submit]').text('Falha ao enviar');

        setTimeout(function () {
          _$form.find('button[type=submit]').text('Enviar');
        }, 3500);

        if (typeof _callback == 'function') {
          _callback('error');
        }

        // setMsgResponse('Houve um problema ao enviar sua mensagem, tente novamente! Ou entre em contato conosco pelo telefone (21) 99644-6925 ', 'error', $form);
      })
      .always(function () {
        //console.log("complete");
        _$form.removeClass('sending');
      });
    }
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

  init: function() {

    const _this = this;

    $('[data-webform]').on('submit', function (event) {
      event.preventDefault();

      var honeyPot = $(this).find('[name="vnda"]');

      if (honeyPot.length > 0) {
        if (honeyPot.val() != '') {
          console.info('ROBOT DETECTED');
          return false;
        }
      }

      if ($(this).data('webform') == 'contato') {
        var respValidated = _this.validateFormContato($(this));
        var htmlErrors = '';

        //console.info('FORM DE CONTATO', respValidated);

        if (respValidated.validated) {
          _this.submitForm($(this), false, function () {
            setMsgResponse(false, 'clear', $(this));
          });
        } else {
          setMsgResponse(respValidated.errors, 'error', $(this));
        }
      } else if ($(this).data('webform') == 'newsletter') {
        var respValidated = _this.validateFormNewsletter($(this));
        var htmlErrors = '';

        //console.info('FORM DE NEWSLETTER', respValidated);

        if (respValidated.validated) {
          _this.submitForm($(this), false, function () {
            setMsgResponse(false, 'clear', $(this));
            showPromoCode();
          });
        } else {
          setMsgResponse(respValidated.errors, 'error', $(this));
        }
      } else {
        _this.submitForm($(this));
      }
    });
  }
}

export default webforms;



