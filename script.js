
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // 1. INTERACTIVE NAVBAR
    // ==================================

    const menuButton = document.getElementById("menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", function () {

            const isOpening = mobileMenu.classList.contains("hidden");

            mobileMenu.classList.toggle("hidden");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpening)
            );

        });

        // Close menu after clicking a navigation link
        mobileMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.add("hidden");
                menuButton.setAttribute("aria-expanded", "false");

            });

        });
    }


    // ==================================
    // 2. DARK / LIGHT MODE
    // ==================================

    // Add light theme styles
   
// ==================================
// 2. DARK / LIGHT MODE
// ==================================

const themeButton = document.getElementById("theme-toggle");

// Light mode CSS
const themeStyle = document.createElement("style");

themeStyle.textContent = `
    body.light-theme {
        background-color: #f8fafc !important;
        color: #111827 !important;
        transition: background-color 0.3s, color 0.3s;
    }

    body.light-theme .text-gray-100,
    body.light-theme .text-gray-200,
    body.light-theme .text-gray-300,
    body.light-theme .text-gray-400,
    body.light-theme .text-gray-500 {
        color: #1f2937 !important;
    }

    body.light-theme nav,
    body.light-theme #mobile-menu {
        background-color: #ffffff !important;
        color: #111827 !important;
    }

    body.light-theme .bg-gray-950,
    body.light-theme .bg-gray-900,
    body.light-theme .bg-gray-800 {
        background-color: #e5e7eb !important;
    }
`;

document.head.appendChild(themeStyle);

if (themeButton) {

    // Load saved theme
    if (localStorage.getItem("portfolio-theme") === "light") {
        document.body.classList.add("light-theme");
    }

    function updateThemeButton() {
        const isLight = document.body.classList.contains("light-theme");

        themeButton.textContent = isLight
            ? "🌙 Dark Mode"
            : "☀️ Light Mode";
    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

        updateThemeButton();

    });
}


    // ==================================
    // 3. ANIMATED TYPING EFFECT
    // ==================================

    const typingText = document.getElementById("typing-text");

    if (typingText) {

        const words = [
            "Aspiring Web Developer",
            "Programmer",
            "Chess Enthusiast",
            "Tech Explorer"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

            typingText.textContent = words[0];

        } else {

            function typeEffect() {

                const currentWord = words[wordIndex];

                if (!deleting) {

                    charIndex++;

                    typingText.textContent =
                        currentWord.substring(0, charIndex);

                    if (charIndex === currentWord.length) {

                        deleting = true;

                        setTimeout(typeEffect, 1200);
                        return;
                    }

                } else {

                    charIndex--;

                    typingText.textContent =
                        currentWord.substring(0, charIndex);

                    if (charIndex === 0) {

                        deleting = false;

                        wordIndex = (wordIndex + 1) % words.length;
                    }
                }

                setTimeout(typeEffect, deleting ? 50 : 90);

            }

            typeEffect();
        }
    }


    // ==================================
    // 4. BACK TO TOP BUTTON
    // ==================================

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        function checkScroll() {

            if (window.scrollY > 300) {
                backToTop.classList.remove("hidden");
            } else {
                backToTop.classList.add("hidden");
            }

        }

        window.addEventListener("scroll", checkScroll, {
            passive: true
        });

        checkScroll();

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }

});
