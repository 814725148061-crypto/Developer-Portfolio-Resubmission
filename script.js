
/* ==========================================
   VARSHINI RAJA - BEYOND THE CODE
   WEEK 3 JAVASCRIPT ENHANCEMENT

   Features:
   1. Dark / Light Mode
   2. Contact Form Validation
   3. Back-to-Top Button
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // FEATURE 1: DARK / LIGHT MODE
    // ======================================

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeText = document.getElementById("themeText");

    // Read the previously saved theme.
    const savedTheme = localStorage.getItem("portfolioTheme");

    // Apply the selected theme.
    function setTheme(theme) {

        const isLight = theme === "light";

        document.body.classList.toggle("light-mode", isLight);

        themeIcon.textContent = isLight ? "🌙" : "☀️";
        themeText.textContent = isLight ? "Dark Mode" : "Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        // Save the user's choice.
        localStorage.setItem("portfolioTheme", theme);
    }

    // Restore the saved theme or use dark mode by default.
    setTheme(savedTheme === "light" ? "light" : "dark");

    // Change theme when the button is clicked.
    themeToggle.addEventListener("click", function () {

        const currentTheme = document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        setTheme(newTheme);
    });


    // ======================================
    // FEATURE 2: CONTACT FORM VALIDATION
    // ======================================

    const contactForm = document.getElementById("contactForm");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const formStatus = document.getElementById("formStatus");

    // Display an individual field error.
    function showError(input, errorId, message) {

        const errorElement = document.getElementById(errorId);

        errorElement.textContent = message;
        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");
    }

    // Remove an individual field error.
    function clearError(input, errorId) {

        const errorElement = document.getElementById(errorId);

        errorElement.textContent = "";
        input.classList.remove("invalid");
        input.removeAttribute("aria-invalid");
    }

    // Validate the email address format.
    function isValidEmail(email) {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);
    }

    // Validate all form fields.
    function validateForm() {

        let isValid = true;

        // Name validation.
        if (nameInput.value.trim() === "") {

            showError(
                nameInput,
                "nameError",
                "Please enter your name."
            );

            isValid = false;

        } else {

            clearError(nameInput, "nameError");
        }

        // Email validation.
        const email = emailInput.value.trim();

        if (email === "") {

            showError(
                emailInput,
                "emailError",
                "Email address is required."
            );

            isValid = false;

        } else if (!isValidEmail(email)) {

            showError(
                emailInput,
                "emailError",
                "Please enter a valid email address."
            );

            isValid = false;

        } else {

            clearError(emailInput, "emailError");
        }

        // Subject validation.
        if (subjectInput.value.trim() === "") {

            showError(
                subjectInput,
                "subjectError",
                "Please enter a subject."
            );

            isValid = false;

        } else {

            clearError(subjectInput, "subjectError");
        }

        // Message validation.
        if (messageInput.value.trim() === "") {

            showError(
                messageInput,
                "messageError",
                "Please enter your message."
            );

            isValid = false;

        } else {

            clearError(messageInput, "messageError");
        }

        return isValid;
    }

    // Handle form submission.
    contactForm.addEventListener("submit", function (event) {

        // Prevent normal page submission.
        event.preventDefault();

        formStatus.className = "form-status";
        formStatus.textContent = "";

        // Stop if any validation fails.
        if (!validateForm()) {

            formStatus.textContent =
                "Please correct the highlighted fields before submitting.";

            formStatus.className = "form-status error";

            const firstInvalidField =
                contactForm.querySelector(".invalid");

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

            return;
        }

        // Show success only after all fields pass validation.
        formStatus.textContent =
            "✓ Thank you! Your form has passed validation successfully.";

        formStatus.className = "form-status success";

        // Reset the form after successful validation.
        contactForm.reset();

        // Remove any remaining error styling.
        [nameInput, emailInput, subjectInput, messageInput].forEach(
            function (input) {
                input.classList.remove("invalid");
                input.removeAttribute("aria-invalid");
            }
        );

    });

    // Clear field errors as the user edits their input.
    const formInputs = [
        [nameInput, "nameError"],
        [emailInput, "emailError"],
        [subjectInput, "subjectError"],
        [messageInput, "messageError"]
    ];

    formInputs.forEach(function (item) {

        const input = item[0];
        const errorId = item[1];

        input.addEventListener("input", function () {

            clearError(input, errorId);

            formStatus.textContent = "";
            formStatus.className = "form-status";
        });

    });


    // ======================================
    // FEATURE 3: BACK-TO-TOP BUTTON
    // ======================================

    const backToTop = document.getElementById("backToTop");

    // Show or hide the button based on scroll position.
    function handleScroll() {

        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");
        }
    }

    // Listen for page scrolling.
    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    // Return to the beginning when clicked.
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // Check the initial scroll position.
    handleScroll();


    // ======================================
    // ADDITIONAL FEATURE: REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(".reveal");

    // Reveal content as it enters the screen.
    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        // Fallback for browsers without IntersectionObserver.
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }

});


