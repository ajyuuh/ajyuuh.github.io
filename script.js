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