$(document).ready(function () {

    if(window.location.hash) {
        var offset = -110;
        $('html, body').animate({
            scrollTop: ($(window.location.hash).offset().top + offset) + 'px'
        }, 1000, 'swing');
    }


    $(window).scroll(function () {
        if ($(this).scrollTop() > 60) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });

    $('[data-toggle="tooltip"]').tooltip()

    AOS.init({
        easing: 'ease',
        startEvent: 'DOMContentLoaded',
        disable: function() {
            var maxWidth = 500;
            return window.innerWidth < maxWidth;
        }
    });


    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 800, 'easeInOutExpo');
        return false;
    });


    // Header scroll class
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('#header').addClass('header-scrolled');
        } else {
            $('#header').removeClass('header-scrolled');
        }
    });

    if ($(window).scrollTop() > 100) {
        $('#header').addClass('header-scrolled');
    }


    var showChar = 80;
    var ellipsestext = "...";
    $('.more-80').each(function () {
        var content = $(this).html();
        if (content.length > showChar) {
            var c = content.substr(0, showChar);
            var html = c + ellipsestext;
            $(this).html(html);
        }
    });


    // Smooth scroll for the menu and links with .scrollto classes
    $('.main-nav a, .mobile-nav a, .scrollto, .main-menu a').on('click', function () {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            if (target.length) {
                var top_space = 50;

                $('html, body').animate({
                    scrollTop: target.offset().top - top_space
                }, 800, 'easeInOutExpo');

                if ($(this).parents('.nav-menu').length) {
                    $('.nav-menu .menu-active').removeClass('menu-active');
                    $(this).closest('li').addClass('menu-active');
                }

                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('.mobile-nav-toggle i').toggleClass('ion-android-close ion-android-menu');
                    $('.mobile-nav-overly').fadeOut();
                }
                return false;
            }
        }
    });




    $('.mb1').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_1_low.png');
            $('.mb1 img').attr('src','imgs/t1-lowa.png');
            $('.mb2 img').attr('src','imgs/t1-high.png');
            $('.mb3 img').attr('src','imgs/t2-low.png');
            $('.mb4 img').attr('src','imgs/t2-high.png');
            $('.mb5 img').attr('src','imgs/khoide.png');
        }
    });

    $('.mb2').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_1_high.png');
            $('.mb2 img').attr('src','imgs/t1-higha.png');
            $('.mb1 img').attr('src','imgs/t1-low.png');
            $('.mb3 img').attr('src','imgs/t2-low.png');
            $('.mb4 img').attr('src','imgs/t2-high.png');
            $('.mb5 img').attr('src','imgs/khoide.png');
        }
    });

    $('.mb3').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_2_low.png');
            $('.mb3 img').attr('src','imgs/t2-lowa.png');
            $('.mb1 img').attr('src','imgs/t1-low.png');
            $('.mb2 img').attr('src','imgs/t1-high.png');
            $('.mb4 img').attr('src','imgs/t2-high.png');
            $('.mb5 img').attr('src','imgs/khoide.png');

        }
    });

    $('.mb4').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_2_high.png');
            $('.mb4 img').attr('src','imgs/t2-higha.png');
            $('.mb1 img').attr('src','imgs/t1-low.png');
            $('.mb2 img').attr('src','imgs/t1-high.png');
            $('.mb3 img').attr('src','imgs/t2-low.png');
            $('.mb5 img').attr('src','imgs/khoide.png');
        }
    });

    $('.mb5').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_podium_zone.png');
            $('.mb5 img').attr('src','imgs/khoidea.png');
            $('.mb1 img').attr('src','imgs/t1-low.png');
            $('.mb2 img').attr('src','imgs/t1-high.png');
            $('.mb3 img').attr('src','imgs/t2-low.png');
            $('.mb4 img').attr('src','imgs/t2-high.png');

        }
    });



    $('.en-mb1').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_1_low.png');
            $('.en-mb1 img').attr('src','imgs/en-t1la.png');
            $('.en-mb2 img').attr('src','imgs/en-t1h.png');
            $('.en-mb3 img').attr('src','imgs/en-t2l.png');
            $('.en-mb4 img').attr('src','imgs/en-t2h.png');
            $('.en-mb5 img').attr('src','imgs/en-pudium.png');
        }
    });

    $('.en-mb2').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_1_high.png');
            $('.en-mb1 img').attr('src','imgs/en-t1l.png');
            $('.en-mb2 img').attr('src','imgs/en-t1ha.png');
            $('.en-mb3 img').attr('src','imgs/en-t2l.png');
            $('.en-mb4 img').attr('src','imgs/en-t2h.png');
            $('.en-mb5 img').attr('src','imgs/en-pudium.png');
        }
    });

    $('.en-mb3').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_2_low.png');
            $('.en-mb1 img').attr('src','imgs/en-t1l.png');
            $('.en-mb2 img').attr('src','imgs/en-t1h.png');
            $('.en-mb3 img').attr('src','imgs/en-t2la.png');
            $('.en-mb4 img').attr('src','imgs/en-t2h.png');
            $('.en-mb5 img').attr('src','imgs/en-pudium.png');
        }
    });

    $('.en-mb4').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_tower_2_high.png');
            $('.en-mb1 img').attr('src','imgs/en-t1l.png');
            $('.en-mb2 img').attr('src','imgs/en-t1h.png');
            $('.en-mb3 img').attr('src','imgs/en-t2l.png');
            $('.en-mb4 img').attr('src','imgs/en-t2ha.png');
            $('.en-mb5 img').attr('src','imgs/en-pudium.png');
        }
    });

    $('.en-mb5').on({
        'click': function(){
            $('#picturemb').attr('src','imgs/cph_stackingnone_podium_zone.png');
            $('.en-mb1 img').attr('src','imgs/en-t1l.png');
            $('.en-mb2 img').attr('src','imgs/en-t1h.png');
            $('.en-mb3 img').attr('src','imgs/en-t2l.png');
            $('.en-mb4 img').attr('src','imgs/en-t2h.png');
            $('.en-mb5 img').attr('src','imgs/en-pudiuma.png');
        }
    });


    //Replace carousel images into background images.
    $('img.imgBG').each(function () {
        var imgSrc = $(this).attr('src');
        $(this).parent().css({'background-image': 'url(' + imgSrc + ')'});
        $(this).remove();
    });

    $('.itemheight').matchHeight();


    $("#newimagerel").on('click', function() {

        $.fancybox.open([
            {
                src  : 'imgs/anh1.jpg',
                opts : {
                    thumb   : 'imgs/anh1.jpg'
                }
            },
            {
                src  : 'imgs/anh1.1.jpg',
                opts : {
                    thumb   : 'imgs/anh1.1.jpg'
                }
            },
            {
                src  : 'imgs/anh1.2.jpg',
                opts : {
                    thumb   : 'imgs/anh1.2.jpg'
                }
            },
            {
                src  : 'imgs/anh1.3.jpg',
                opts : {
                    thumb   : 'imgs/anh1.3.jpg'
                }
            },
            {
                src  : 'imgs/anh1.4.jpg',
                opts : {
                    thumb   : 'imgs/anh1.4.jpg'
                }
            },
            {
                src  : 'imgs/anh1.5.jpg',
                opts : {
                    thumb   : 'imgs/anh1.5.jpg'
                }
            },
            {
                src  : 'imgs/anh1.6.jpg',
                opts : {
                    thumb   : 'imgs/anh1.6.jpg'
                }
            },
            {
                src  : 'imgs/anh1.7.jpg',
                opts : {
                    thumb   : 'imgs/anh1.7.jpg'
                }
            },
        ], {
            loop : true,
            thumbs : {
                autoStart : true
            }
        });

    });



    var swipergiaithuong = new Swiper('.swiper-container-giaithuong', {
        slidesPerView: 6,
        spaceBetween: 10,
        autoplay: {
            delay: 3000,
        },

        loop:true,

        mousewheel: {
        },

        breakpoints: {
            320: {
                slidesPerView: 3,
                spaceBetween: 10,
            },
            640: {
                slidesPerView: 3,
                spaceBetween: 10,
            },
            768: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 6,
                spaceBetween: 20,
            },
        }
    });

    var swiperhinhanh = new Swiper('.swiper-container-hinhanh', {
        slidesPerView: 5,
        spaceBetween: 20,
        breakpoints: {
            320: {
                slidesPerView: 2,
                spaceBetween: 10,
            },
            640: {
                slidesPerView: 3,
                spaceBetween: 10,
            },
            768: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 20,
            },
        }

    });





});

//refresh animations
$(window).on('load', function() {
    AOS.refresh();
});

