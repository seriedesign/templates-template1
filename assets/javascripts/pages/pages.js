const Pages = {
    setCollapsesAtendimento: function(){
        $('[data-action="toggle-content"]').on('click', function(event) {
            event.preventDefault();
      
            $('.section-content').slideUp();
      
            var parent = $(this).parent('h2'),
                answer = parent.siblings('.section-content');
      
            if(parent.hasClass('active')) {
              parent.removeClass('active');
              answer.slideUp();
            } else {
              $('h2').removeClass('active');
              answer.slideDown();
              parent.addClass('active');
            }
          });
      
          $(document).ready(function () {
            if(location.hash != null && location.hash != "") {
              $('.section-content').slideUp();
      
              $('h2').removeClass('active');
              $(location.hash).addClass('active');
              $(location.hash).siblings('.section-content').slideDown();
            }
        });
    },
    init: function () {
        this.setCollapsesAtendimento();
    },
};

export default Pages;
