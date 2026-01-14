$(document).ready(function () {

    /* 1. SCROLL REVEAL ANIMATION */
    // Detecta elementos con clase .fade-in-section y los muestra al hacer scroll
    $(window).scroll(function () {
        $('.fade-in-section').each(function (i) {
            var bottom_of_object = $(this).offset().top + 100; // Offset para que no aparezca inmediatamente
            var bottom_of_window = $(window).scrollTop() + $(window).height();

            if (bottom_of_window > bottom_of_object) {
                $(this).addClass('is-visible');
            }
        });
    });

    // Disparar scroll al inicio para mostrar elementos que ya estén en pantalla
    $(window).trigger('scroll');


    /* 2. NAVBAR SCROLL EFFECT REMOVED */


});
