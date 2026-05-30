$(function (){
    $('#navbarSupportedContent li a').click(function(){
        $('a.active').removeClass('active');
        $(this).addClass('active');
    })
})
$(document).ready(function(){
    var sliderElement = $("#destinationList");
    console.log("Slider element found:", sliderElement);
    sliderElement.slick({
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1
    });
});
$(function() {
    $('#header-packages ul li a').click(function() {
        let className = $(this).attr('class');
        $('a.active').removeClass('active');
        $(this).addClass('active');
        if (className === 'all') {
            $('.packageItem').fadeIn('1000')
        }else{
            $('.packageItem').hide().filter('.'+className).fadeIn('1000')
        }
        return false;
    })
})
$(document).ready(function() {
    $('button.btn-signup').click(function () {
        window.location.href = 'signUp-login.html';
    })
})
$(document).ready(function(){
    $('button.btn-login').click(function (){
        window.location.href = 'signUp-login.html';
    })
})
$(document).ready(function(){
    $('#chat-bot').click(function (){
        window.location.href = 'chat-bot-index.html';
    })
})