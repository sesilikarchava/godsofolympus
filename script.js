
/* =====================================
   DIVINE ARCHIVE — JAVASCRIPT
===================================== */

// GODS ARRAY

const gods = [
    {
        name: "Circe",
        category: "other",
        number: "001",
        subject: "LAND / ENCHANTMENT",
        description: "THE QUEEN OF SORCERY. TURNS MEN INTO PIGS",
        image: "https://i.pinimg.com/736x/c7/1d/b7/c71db7b50dd48b5f9e5ba5f23b1023d7.jpg"
    },
    {
        name: "Hera",
        category: "olympian",
        number: "002",
        subject: "MARRIAGE / FAMILY",
        description: "QUEEN OF THE GODS",
        image: "https://i.pinimg.com/1200x/9a/90/91/9a90912c6626e372a1ce2a0b19361255.jpg"
    },
    {
        name: "Poseidon",
        category: "olympian",
        number: "003",
        subject: "SEA / EARTHQUAKES",
        description: "RULER OF THE SEAS",
        image: "https://i.pinimg.com/736x/a5/73/a0/a573a09f83dbc4c2c185351b70b84069.jpg"
    },
    {
        name: "Demeter",
        category: "olympian",
        number: "004",
        subject: "HARVEST / AGRICULTURE",
        description: "GODDESS OF HARVEST",
        image: "https://i.pinimg.com/736x/57/a6/cc/57a6cc0c2ad443bdf643c0be006532e4.jpg"
    },
    {
        name: "Athena",
        category: "olympian",
        number: "005",
        subject: "WISDOM / STRATEGY",
        description: "GODDESS OF WISDOM",
        image: "https://i.pinimg.com/736x/62/8b/1d/628b1d9ca9667819a819514b972f6ceb.jpg"
    },
    {
        name: "Apollo",
        category: "olympian",
        number: "006",
        subject: "MUSIC / PROPHECY",
        description: "GOD OF MUSIC AND LIGHT",
        image: "https://i.pinimg.com/736x/58/c7/04/58c7041123e2927a21dec771d07968da.jpg"
    },
    {
        name: "Artemis",
        category: "olympian",
        number: "007",
        subject: "HUNT / WILDERNESS",
        description: "GODDESS OF THE HUNT",
        image: "https://i.pinimg.com/1200x/1d/29/36/1d29362524740e2e4b9d31ff4fb141b4.jpg"
    },
    {
        name: "Ares",
        category: "olympian",
        number: "008",
        subject: "WAR / CONFLICT",
        description: "GOD OF WAR",
        image: "https://i.pinimg.com/736x/bc/40/48/bc4048764a4ce20045589e77ca5e8e3d.jpg"
    },
    {
        name: "Aphrodite",
        category: "olympian",
        number: "009",
        subject: "LOVE / BEAUTY",
        description: "GODDESS OF LOVE",
        image: "https://i.pinimg.com/736x/11/2a/dd/112add33df3e1f2c6d99ceb0ea5b361f.jpg"
    },
    {
        name: "Hephaestus",
        category: "olympian",
        number: "010",
        subject: "FIRE / CRAFT",
        description: "DIVINE CRAFTSMAN",
        image: "https://i.pinimg.com/1200x/5d/40/1f/5d401f2e66294297bc4bc18772c0b4b2.jpg"
    },
    {
        name: "Hermes",
        category: "olympian",
        number: "011",
        subject: "MESSENGER / TRAVEL",
        description: "MESSENGER OF THE GODS",
        image: "https://i.pinimg.com/736x/4e/c1/31/4ec1310e22b81ced9c6e87e2ce1b5df1.jpg"
    },
    {
        name: "Dionysus",
        category: "olympian",
        number: "012",
        subject: "THEATRE / FESTIVAL",
        description: "GOD OF WINE AND THEATRE",
        image: "https://i.pinimg.com/1200x/22/f3/1d/22f31decc1601b2bc6798fc4eb989511.jpg"
    },
    {
        name: "Hades",
        category: "other",
        number: "013",
        subject: "UNDERWORLD / DEAD",
        description: "RULER OF THE UNDERWORLD",
        image: "https://i.pinimg.com/736x/ed/1b/de/ed1bdeaacf219dc3a0f446203f129940.jpg"
    },
    {
        name: "Persephone",
        category: "other",
        number: "014",
        subject: "SPRING / UNDERWORLD",
        description: "QUEEN OF THE UNDERWORLD",
        image: "https://i.pinimg.com/736x/f6/6a/82/f66a82c72d02953d63e80a40f355a4c6.jpg"
    }
];


// DISPLAY GOD CARDS FROM ARRAY

const godDirectory = document.querySelector("#godDirectory");

if (godDirectory) {
    godDirectory.innerHTML = gods.map(god => `
        <article class="directory-card"
            data-category="${god.category}"
            data-name="${god.name.toLowerCase()}">

            <div class="directory-photo">
                <img src="${god.image}" alt="${god.name}">
                <span>${god.number}</span>
            </div>

            <div class="directory-info">
                <p>${god.subject}</p>
                <h3>${god.name.toUpperCase()}</h3>
                <span>${god.description}</span>
            </div>

        </article>
    `).join("");
}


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


// GOD DIRECTORY SEARCH AND FILTER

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
        noGods.style.display =
            visibleCount === 0 ? "block" : "none";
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

    if (question) {
        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");

            faqItems.forEach(otherItem => {
                otherItem.classList.remove("open");
            });

            if (!isOpen) {
                item.classList.add("open");
            }
        });
    }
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

if ("IntersectionObserver" in window) {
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
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}
