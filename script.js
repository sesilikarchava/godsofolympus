
/* =====================================
   DIVINE ARCHIVE — JAVASCRIPT
===================================== */

// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("open");
        navMenu.classList.toggle("show");
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("open");
            navMenu.classList.remove("show");
        });
    });
}


// LIGHT / DARK MODE

const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("divine-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

function updateThemeIcon() {
    if (themeToggle) {
        themeToggle.textContent =
            document.body.classList.contains("light-theme") ? "☾" : "☼";
    }
}

updateThemeIcon();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        localStorage.setItem(
            "divine-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();
    });
}


// GOD DIRECTORY SEARCH

const godSearch = document.querySelector("#godSearch");
const godCards = document.querySelectorAll(".directory-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const noGods = document.querySelector("#noGods");

let currentFilter = "all";

function filterGods() {
    const searchValue = godSearch
        ? godSearch.value.toLowerCase().trim()
        : "";

    let visibleCount = 0;

    godCards.forEach(card => {
        const name = card.dataset.name;
        const category = card.dataset.category;

        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            currentFilter === "all" ||
            category === currentFilter;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (noGods) {
        noGods.style.display = visibleCount === 0 ? "block" : "none";
    }
}

if (godSearch) {
    godSearch.addEventListener("input", filterGods);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        currentFilter = button.dataset.filter;

        filterGods();
    });
});


// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        faqItems.forEach(otherItem => {
            otherItem.classList.remove("open");
        });

        if (!isOpen) {
            item.classList.add("open");
        }
    });
});





// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-kicker, .portrait, .timeline-item, " +
    ".creature-card, .directory-card, .editorial-card, " +
    ".river-item, .realm-card, .faq-item"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});
