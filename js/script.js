
// ==========================================
// SIDLAK BANOG DANCE TROUPE
// WEBSITE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. RESPONSIVE MOBILE NAVIGATION
    const header = document.querySelector("header");
    const nav = document.querySelector("nav");

    if (header && nav) {
        const menuButton = document.createElement("button");

        menuButton.type = "button";
        menuButton.className = "menu-toggle";
        menuButton.textContent = "☰ Menu";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        header.insertBefore(menuButton, nav);

        menuButton.addEventListener("click", function () {
            nav.classList.toggle("active");

            const isOpen = nav.classList.contains("active");
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.textContent = "☰ Menu";
            });
        });
    }


    // 2. IMAGE GALLERY LIGHTBOX
    const galleryImages = document.querySelectorAll(
        ".gallery-card img"
    );

    if (galleryImages.length > 0) {
        const lightbox = document.createElement("div");

        lightbox.className = "lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Image preview");

        lightbox.innerHTML = `
            <button class="lightbox-close" type="button"
                aria-label="Close image preview">&times;</button>
            <img src="" alt="Expanded gallery image">
        `;

        document.body.appendChild(lightbox);

        const preview = lightbox.querySelector("img");
        const closeButton = lightbox.querySelector(
            ".lightbox-close"
        );

        galleryImages.forEach(function (image) {
            image.style.cursor = "pointer";

            image.addEventListener("click", function () {
                preview.src = image.src;
                preview.alt = image.alt;
                lightbox.classList.add("show");
                closeButton.focus();
            });
        });

        function closeLightbox() {
            lightbox.classList.remove("show");
        }

        closeButton.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeLightbox();
            }
        });
    }


    // 3. CURRENT YEAR IN FOOTER
    const footer = document.querySelector("footer");

    if (footer) {
        const year = new Date().getFullYear();
        const footerText = footer.querySelector("p");

        if (footerText) {
            footerText.innerHTML = footerText.innerHTML.replace(
                /©\s*\d{4}/,
                "© " + year
            );
        }
    }


    // 4. CONTACT FORM VALIDATION
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

/* ==========================================
   SIDLAK BANOG DANCE TROUPE
   WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. RESPONSIVE MOBILE NAVIGATION
    // ======================================

    const header = document.querySelector("header");
    const nav = header?.querySelector("nav");

    if (header && nav) {
        const menuButton = document.createElement("button");

        menuButton.type = "button";
        menuButton.className = "menu-toggle";
        menuButton.textContent = "☰ Menu";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        header.insertBefore(menuButton, nav);

        menuButton.addEventListener("click", function () {
            const isOpen = nav.classList.toggle("active");

            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.textContent = "☰ Menu";
            });
        });

        // Close the menu when returning to desktop size.
        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.textContent = "☰ Menu";
            }
        });
    }


    // ======================================
    // 2. ACCESSIBLE GALLERY LIGHTBOX
    // ======================================

    const galleryImages = document.querySelectorAll(
        ".gallery-card img"
    );

    if (galleryImages.length > 0) {

        const lightbox = document.createElement("div");

        lightbox.className = "lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Gallery image preview");
        lightbox.setAttribute("aria-hidden", "true");

        const closeButton = document.createElement("button");
        closeButton.className = "lightbox-close";
        closeButton.type = "button";
        closeButton.textContent = "×";
        closeButton.setAttribute("aria-label", "Close image preview");

        const preview = document.createElement("img");
        preview.alt = "Expanded gallery image";

        lightbox.appendChild(closeButton);
        lightbox.appendChild(preview);
        document.body.appendChild(lightbox);

        let previousFocus = null;

        function openLightbox(image) {
            previousFocus = document.activeElement;

            preview.src = image.src;
            preview.alt = image.alt;

            lightbox.classList.add("show");
            lightbox.setAttribute("aria-hidden", "false");

            closeButton.focus();
        }

        function closeLightbox() {
            lightbox.classList.remove("show");
            lightbox.setAttribute("aria-hidden", "true");

            if (previousFocus) {
                previousFocus.focus();
            }
        }

        galleryImages.forEach(function (image) {
            image.style.cursor = "pointer";

            image.addEventListener("click", function () {
                openLightbox(image);
            });

            image.setAttribute("tabindex", "0");
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", "View image: " + image.alt);

            image.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openLightbox(image);
                }
            });
        });

        closeButton.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (!lightbox.classList.contains("show")) {
                return;
            }

            if (event.key === "Escape") {
                closeLightbox();
            }

            // Keep keyboard focus inside the lightbox.
            if (event.key === "Tab") {
                event.preventDefault();
                closeButton.focus();
            }
        });
    }


    // ======================================
    // 3. AUTOMATIC COPYRIGHT YEAR
    // ======================================

    const footer = document.querySelector("footer");

    if (footer) {
        const footerParagraph = footer.querySelector("p");

        if (footerParagraph) {
            const currentYear = new Date().getFullYear();

            footerParagraph.innerHTML =
                footerParagraph.innerHTML.replace(
                    /©\s*\d{4}/,
                    "© " + currentYear
                );
        }
    }


    // ======================================
    // 4. CONTACT FORM VALIDATION
    // ======================================

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        const formMessage = document.querySelector("#formMessage");

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();

                if (formMessage) {
                    formMessage.textContent =
                        "Please complete all required fields correctly.";
                }

                return;
            }

            if (formMessage) {
                formMessage.textContent =
                    "Your form has passed validation. " +
                    "Message sending is not yet connected.";
            } else {
                alert(
                    "Your form has passed validation. " +
                    "Message sending is not yet connected."
                );
            }
        });
    }

});

            alert(
                "Thank you for contacting SIDLAK BANOG! " +
                "Your form is ready, but it needs a backend or " +
                "form service to send your message."
            );

            contactForm.reset();
        });
    }

});
