// ================= MOBILE NAVIGATION =================

document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const revealSections = document.querySelectorAll(
            "main > section:not(.hero), " +
            "main > .about-page > section, " +
            "main > .portfolio-page > section, " +
            "main > .contact-page > section, " +
            "main > .project-detail-page > section"
        );
        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });

        revealSections.forEach(section => {
            section.classList.add("reveal-on-scroll");
            sectionObserver.observe(section);
        });
    }

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            navLinks.classList.toggle("show", !isExpanded);
            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const filterStatus = document.querySelector(".filter-status");

    if (filterButtons.length && projectCards.length) {
        const updateVisibleProjects = selectedCategory => {
            let visibleCount = 0;

            filterButtons.forEach(button => {
                const isActive = button.dataset.category === selectedCategory;
                button.classList.toggle("active", isActive);
                button.setAttribute("aria-pressed", String(isActive));
            });

            projectCards.forEach(card => {
                const isVisible = selectedCategory === "all" ||
                    selectedCategory === card.dataset.category;

                card.hidden = !isVisible;
                if (isVisible) {
                    visibleCount += 1;
                }
            });

            if (filterStatus) {
                filterStatus.textContent = visibleCount
                    ? `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown`
                    : "No projects in this category yet.";
            }
        };

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                const selectedCategory = button.dataset.category;
                const startViewTransition = document.startViewTransition;

                if (startViewTransition && !prefersReducedMotion) {
                    startViewTransition.call(document, () => {
                        updateVisibleProjects(selectedCategory);
                    });
                } else {
                    updateVisibleProjects(selectedCategory);
                }
            });
        });

        updateVisibleProjects("all");
    }

    const showImageFallback = image => {
        image.hidden = true;
        image.parentElement.classList.add("image-unavailable");
    };

    document.querySelectorAll(".project-image img, .project-detail-image img").forEach(image => {
        image.addEventListener("error", () => {
            showImageFallback(image);
        });

        if (image.complete && image.naturalWidth === 0) {
            showImageFallback(image);
        }
    });

});