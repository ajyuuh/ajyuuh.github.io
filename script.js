/* =====================================================
   YEAR
===================================================== */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton =
    document.getElementById("menuButton");

const navMenu =
    document.querySelector(".nav-menu");


if (menuButton && navMenu) {

    menuButton.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });


    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

        });

    });

}


/* =====================================================
   NAVBAR SHADOW
===================================================== */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        navbar.style.boxShadow =
            "0 8px 30px rgba(0,0,0,0.06)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

});


/* =====================================================
   PROJECT IMAGE SUPPORT
===================================================== */

document
    .querySelectorAll(".project-visual")
    .forEach(project => {

        project.addEventListener("mouseenter", () => {

            project.style.transform =
                "translateY(-3px)";

        });


        project.addEventListener("mouseleave", () => {

            project.style.transform =
                "translateY(0)";

        });

    });


/* =====================================================
   GLIDER MEDIA GALLERY
===================================================== */

document
    .querySelectorAll(".glider-media")
    .forEach(gallery => {

        const slides = Array.from(
            gallery.querySelectorAll(".glider-slide")
        );

        const thumbnails = Array.from(
            gallery.querySelectorAll(".glider-thumbnail")
        );

        const previousButton =
            gallery.querySelector(".glider-prev");

        const nextButton =
            gallery.querySelector(".glider-next");

        let currentIndex = 0;
        const showSlide = index => {

            currentIndex =
                (index + slides.length) % slides.length;

            slides.forEach((slide, slideIndex) => {

                const isActive = slideIndex === currentIndex;

                slide.classList.toggle("active-media", isActive);

                if (slide.tagName === "VIDEO") {

                    if (isActive) {

                        slide.currentTime = 0;
                        slide.play().catch(() => {});

                    } else {

                        slide.pause();

                    }

                }

            });


            thumbnails.forEach((thumbnail, thumbnailIndex) => {

                const isActive = thumbnailIndex === currentIndex;

                thumbnail.classList.toggle("active-thumbnail", isActive);
                thumbnail.setAttribute("aria-selected", isActive);

            });

        };


        const selectSlide = index => {

            showSlide(index);

        };


        gallery.addEventListener("click", event => {

            const target = event.target.closest("button");

            if (!target) {

                return;

            }

            if (target === previousButton) {

                selectSlide(currentIndex - 1);

            } else if (target === nextButton) {

                selectSlide(currentIndex + 1);

            } else {

                const thumbnailIndex = thumbnails.indexOf(target);

                if (thumbnailIndex !== -1) {

                    selectSlide(thumbnailIndex);

                }

            }

        });


        showSlide(currentIndex);

    });
