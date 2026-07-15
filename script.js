

/* ==========================
   MOBILE MENU
========================== */

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* ==========================
   CLOSE MENU AFTER CLICK
========================== */

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* ==========================
   SCROLL REVEAL ANIMATION
========================== */

const revealElements =
document.querySelectorAll(
".section, .project-card, .skill-card, .glass-card"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("show");

        }
    });
}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* ==========================
   CONTACT FORM
========================== */

const contactForm =
document.querySelector(".contact-form");

contactForm.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        alert(
            "Thank you! Your message has been sent successfully."
        );

        contactForm.reset();
    }
);


/* ==========================
   NAVBAR BACKGROUND CHANGE
========================== */

window.addEventListener(
    "scroll",
    () => {

        const navbar =
        document.querySelector(".navbar");

        if (window.scrollY > 50) {

            navbar.style.background =
            "rgba(0,0,0,0.85)";

        }

        else {

            navbar.style.background =
            "rgba(0,0,0,0.4)";
        }

    }
);


/* ==========================
   ACTIVE NAV LINK
========================== */

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            if (
                pageYOffset >= sectionTop
            ) {
                current =
                section.getAttribute("id");
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active-link");

            if (
                link.getAttribute("href")
                === "#" + current
            ) {
                link.classList.add(
                    "active-link"
                );
            }

        });

    }
);
/* ==========================
   HERO PROFESSION ANIMATION
========================== */

const professions = [
    "Web Developer",
    "Java Programmer",
    "Software Developer",
    "Database Enthusiast",
    "Problem Solver"
];

let professionIndex = 0;

const professionElement =
document.getElementById("hero-profession");

function changeProfession(){

    professionElement.textContent =
    professions[professionIndex];

    professionIndex++;

    if(professionIndex >= professions.length){
        professionIndex = 0;
    }
}

changeProfession();

setInterval(changeProfession, 2000);