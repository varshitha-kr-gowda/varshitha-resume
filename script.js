$(document).ready(function () {
    // 1. Dynamic copyright year
    $("#year").text(new Date().getFullYear());

    // 2. Mobile navigation drawer toggle (jQuery)
    $("#menu-toggle").on("click", function () {
        const $nav = $("#nav-links");
        const isOpen = $nav.hasClass("open");
        $nav.slideToggle(220, function () {
            if ($(this).is(":visible")) {
                $(this).addClass("open").css("display", "");
            } else {
                $(this).removeClass("open").css("display", "");
            }
        });
        $(this).attr("aria-expanded", String(!isOpen));
    });

    // Close mobile menu when a link is clicked
    $("#nav-links a").on("click", function () {
        if ($(window).width() <= 768 && $("#nav-links").hasClass("open")) {
            $("#nav-links").slideUp(180, function () {
                $(this).removeClass("open").css("display", "");
            });
            $("#menu-toggle").attr("aria-expanded", "false");
        }
    });

    // 3. Smooth scrolling for same-page hash links
    $('a[href^="#"]').on("click", function (e) {
        const targetId = $(this).attr("href");
        if (targetId && targetId.length > 1) {
            const $target = $(targetId);
            if ($target.length) {
                e.preventDefault();
                $("html, body").animate(
                    { scrollTop: $target.offset().top - 78 },
                    550
                );
            }
        }
    });

    // 4. Scroll-to-top button visibility and action
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 280) {
            $("#backToTop").fadeIn(200);
        } else {
            $("#backToTop").fadeOut(200);
        }
    });

    $("#backToTop").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 500);
    });

    // 5. Animate skill indicator bars when present
    function animateSkillBars() {
        $(".skill-fill").each(function () {
            const targetWidth = $(this).data("level");
            if (targetWidth) {
                $(this).css("width", targetWidth + "%");
            }
        });
    }

    if ($(".skill-fill").length) {
        setTimeout(animateSkillBars, 150);
    }

    // 6. Project category filter tabs on projects.html
    $(".filter-btn").on("click", function () {
        const category = $(this).data("filter");
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        if (category === "all") {
            $(".project-card").fadeIn(260);
        } else {
            $(".project-card").each(function () {
                const cardCat = $(this).data("category");
                if (cardCat === category) {
                    $(this).fadeIn(260);
                } else {
                    $(this).fadeOut(180);
                }
            });
        }
    });

    // 7. Copy email helper button
    $(".copy-btn").on("click", function () {
        const textToCopy = $(this).data("copy");
        const $btn = $(this);
        if (navigator.clipboard && textToCopy) {
            navigator.clipboard.writeText(textToCopy).then(function () {
                const orig = $btn.text();
                $btn.text("Copied!");
                setTimeout(function () {
                    $btn.text(orig);
                }, 1800);
            });
        }
    });

    // 8. Front-end contact form validation (contact.html)
    const $contactForm = $("#contactForm");
    if ($contactForm.length) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        function setFieldState($input, errorSelector, isValid, message) {
            const $error = $(errorSelector);
            if (isValid) {
                $input.removeClass("is-invalid").addClass("is-valid");
                $error.hide().text("");
            } else {
                $input.removeClass("is-valid").addClass("is-invalid");
                $error.text(message).fadeIn(150);
            }
            return isValid;
        }

        function validateName() {
            const $el = $("#fullName");
            const val = $.trim($el.val());
            return setFieldState(
                $el,
                "#nameError",
                val.length >= 2,
                "Please enter your name (at least 2 characters)."
            );
        }

        function validateEmail() {
            const $el = $("#email");
            const val = $.trim($el.val());
            return setFieldState(
                $el,
                "#emailError",
                emailRegex.test(val),
                "Please enter a valid email address."
            );
        }

        function validateSubject() {
            const $el = $("#subject");
            const val = $.trim($el.val());
            return setFieldState(
                $el,
                "#subjectError",
                val.length >= 3,
                "Please enter a subject (at least 3 characters)."
            );
        }

        function validateMessage() {
            const $el = $("#message");
            const val = $.trim($el.val());
            return setFieldState(
                $el,
                "#messageError",
                val.length >= 10,
                "Please write a message of at least 10 characters."
            );
        }

        $("#fullName").on("blur input", validateName);
        $("#email").on("blur input", validateEmail);
        $("#subject").on("blur input", validateSubject);
        $("#message").on("blur input", function () {
            $("#msgCount").text($(this).val().length + " / 500 characters");
            validateMessage();
        });

        $contactForm.on("submit", function (e) {
            e.preventDefault();
            const ok =
                validateName() &
                validateEmail() &
                validateSubject() &
                validateMessage();

            const $feedback = $("#formFeedback");
            $feedback.hide().removeClass("success error");

            if (ok) {
                const senderName = $.trim($("#fullName").val());
                $feedback
                    .addClass("success")
                    .html(
                        "<strong>Validation passed (Front-end Demo):</strong> Thank you, " +
                            $("<div>").text(senderName).html() +
                            ". Because this site is hosted statically on GitHub Pages without a backend server, no message was transmitted. Please reach me directly at <a href=\"mailto:varshithakrgowda@gmail.com\">varshithakrgowda@gmail.com</a>."
                    )
                    .fadeIn(220);

                $contactForm[0].reset();
                $(".form-control").removeClass("is-valid is-invalid");
                $("#msgCount").text("0 / 500 characters");
            } else {
                $feedback
                    .addClass("error")
                    .text("Please correct the highlighted fields before submitting.")
                    .fadeIn(220);
            }
        });
    }
});
