// ========================================
// IRON FORGE FITNESS - SCRIPT.JS
// ========================================

document.addEventListener("DOMContentLoaded", function () {

  // ==============================
  // NAVBAR SCROLL EFFECT
  // ==============================

  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });


  // ==============================
  // MOBILE MENU
  // ==============================

  const navToggle = document.querySelector(".navbar__toggle");
  const navMenu = document.querySelector(".navbar__nav");

  if (navToggle && navMenu) {

    navToggle.addEventListener("click", function () {

      navMenu.classList.toggle("active");

    });

    document.querySelectorAll(".navbar__link").forEach(function (link) {

      link.addEventListener("click", function () {

        navMenu.classList.remove("active");

      });

    });

  }


  // ==============================
  // REVEAL ANIMATION
  // FIXES EMPTY BLACK SPACES
  // ==============================

  const revealElements = document.querySelectorAll(".reveal");

  function revealOnScroll() {

    revealElements.forEach(function (element) {

      const windowHeight = window.innerHeight;
      const elementTop = element.getBoundingClientRect().top;
      const revealPoint = 100;

      if (elementTop < windowHeight - revealPoint) {

        element.classList.add("active");

      }

    });

  }

  window.addEventListener("scroll", revealOnScroll);

  // Run immediately when page loads
  revealOnScroll();


  // ==============================
  // STATISTICS COUNTER
  // ==============================

  const stats = document.querySelectorAll(".stat__number");

  let statsStarted = false;

  function animateStats() {

    const statsSection = document.querySelector(".stats");

    if (!statsSection || statsStarted) return;

    const position = statsSection.getBoundingClientRect().top;

    if (position < window.innerHeight) {

      statsStarted = true;

      stats.forEach(function (stat) {

        const target = Number(stat.dataset.target);
        const suffix = stat.dataset.suffix || "";

        let current = 0;

        const increment = Math.ceil(target / 50);

        function updateCounter() {

          current += increment;

          if (current < target) {

            stat.textContent = current + suffix;

            requestAnimationFrame(updateCounter);

          } else {

            stat.textContent = target + suffix;

          }

        }

        updateCounter();

      });

    }

  }

  window.addEventListener("scroll", animateStats);

  animateStats();


  // ==============================
  // MEMBERSHIP BUTTONS
  // ==============================

  const planButtons =
    document.querySelectorAll(".plan-card__btn");

  planButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const plan = button.dataset.plan;

      alert(
        "Thanks for choosing the " +
        plan +
        " plan! Please contact Iron Forge Fitness to complete your membership."
      );

    });

  });


  // ==============================
  // BACK TO TOP BUTTON
  // ==============================

  const backToTop =
    document.querySelector(".back-to-top");

  if (backToTop) {

    window.addEventListener("scroll", function () {

      if (window.scrollY > 500) {

        backToTop.classList.add("show");

      } else {

        backToTop.classList.remove("show");

      }

    });

    backToTop.addEventListener("click", function () {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }


  // ==============================
  // CONTACT FORM
  // ==============================

  const contactForm =
    document.querySelector(".contact__form");

  if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const name =
        document.querySelector("#name");

      const email =
        document.querySelector("#email");

      const message =
        document.querySelector("#message");

      const success =
        document.querySelector("#formSuccess");

      let valid = true;


      // Reset errors

      document.querySelectorAll(".form-error")
        .forEach(function (error) {

          error.textContent = "";

        });


      // Name validation

      if (!name.value.trim()) {

        document.querySelector("#nameError")
          .textContent = "Please enter your name.";

        valid = false;

      }


      // Email validation

      if (!email.value.includes("@")) {

        document.querySelector("#emailError")
          .textContent =
          "Please enter a valid email address.";

        valid = false;

      }


      // Message validation

      if (message.value.trim().length < 10) {

        document.querySelector("#messageError")
          .textContent =
          "Please enter at least 10 characters.";

        valid = false;

      }


      // Success

      if (valid) {

        success.textContent =
          "Thank you! Your message has been sent successfully.";

        contactForm.reset();

      }

    });

  }


});