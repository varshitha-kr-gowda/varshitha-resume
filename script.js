
$(document).ready(function() {

    // Dynamic year
    $("#year").text(new Date().getFullYear());

    // Smooth scrolling
    $('a[href^="#"]').on("click", function(e) {
        let target = $(this.getAttribute("href"));

        if (target.length) {
            e.preventDefault();

            $("html, body").animate({
                scrollTop: target.offset().top - 80
            }, 600);
        }
    });

    // Card hover effect
    $(".card").hover(
        function() {
            $(this).css("transform", "translateY(-5px)");
        },
        function() {
            $(this).css("transform", "translateY(0)");
        }
    );

});
