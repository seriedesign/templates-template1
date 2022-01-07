const tag = {
  setFilterSelected: function () {
    var sPageURL = decodeURI(window.location.search.substring(1)),
      sURLVariables = sPageURL.split('&'),
      sParameterName,
      i;

    for (i = 0; i < sURLVariables.length; i++) {
      sParameterName = sURLVariables[i].split('=');

      // console.log('nome do parametro', sParameterName[0])
      // console.log('valor do parametro', sParameterName[1])

      if (
        $(
          '.filters-form [name="' +
            sParameterName[0] +
            '"][value="' +
            sParameterName[1] +
            '"]'
        ).length > 0
      ) {
        // console.log('achou')
        $(
          '.filters-form [name="' +
            sParameterName[0] +
            '"][value="' +
            sParameterName[1] +
            '"]'
        )
          .closest('li')
          .addClass('selected');
        $(
          '.filters-form [name="' +
            sParameterName[0] +
            '"][value="' +
            sParameterName[1] +
            '"]'
        ).attr('checked', true);
      }
    }
  },
  init: function () {
    this.setFilterSelected();
  },
};

export default tag;
