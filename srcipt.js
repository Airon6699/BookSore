const cards = document.querySelectorAll(".book-card");
const filters = document.querySelectorAll(".filter-btn");
const search = document.querySelector("#search");
const noResults = document.querySelector("#no-results");

const cartPanel = document.querySelector("#cart-panel");
const favoritesPanel = document.querySelector("#favorites-panel");
const overlay = document.querySelector("#overlay");

const cartCount = document.querySelector("#cart-count");
const favoriteCount = document.querySelector("#favorite-count");
const cartTotal = document.querySelector("#cart-total");
const favoriteTotal = document.querySelector("#favorite-total");

const cartContent = document.querySelector("#cart-content");
const favoritesContent = document.querySelector("#favorites-content");

let activeFilter = "all";
let cart = [];
let favorites = [];

function filterBooks() {
    const value = search.value.toLowerCase().trim();
    let visible = 0;

    cards.forEach(card => {
        const category = card.dataset.category;
        const title = card.dataset.title.toLowerCase();
        const author = card.dataset.author.toLowerCase();

        const matchesFilter = activeFilter === "all" || category === activeFilter;
        const matchesSearch = title.includes(value) || author.includes(value);

        if (matchesFilter && matchesSearch) {
            card.classList.remove("hidden");
            visible++;
        } else {
            card.classList.add("hidden");
        }
    });

    noResults.classList.toggle("show", visible === 0);
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        activeFilter = button.dataset.filter;

        filterBooks();
    });
});

search.addEventListener("input", filterBooks);

document.querySelectorAll("[data-category-link]").forEach(link => {
    link.addEventListener("click", () => {
        activeFilter = link.dataset.categoryLink;

        filters.forEach(button => {
            button.classList.toggle("active", button.dataset.filter === activeFilter);
        });

        filterBooks();
    });
});

function updateCart() {
    cartCount.textContent = cart.length;
    cartTotal.textContent = cart.length;

    if (cart.length === 0) {
        cartContent.textContent = "Your cart is empty.";
        return;
    }

    cartContent.textContent = cart
        .map(book => `${book.title} — $${book.price.toFixed(2)}`)
        .join("\n");
}

function updateFavorites() {
    favoriteCount.textContent = favorites.length;
    favoriteTotal.textContent = favorites.length;

    if (favorites.length === 0) {
        favoritesContent.textContent = "No favorite books yet.";
        return;
    }

    favoritesContent.textContent = favorites
        .map(book => book.title)
        .join("\n");
}

document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".book-card");

        const book = {
            title: card.dataset.title,
            price: Number(card.dataset.price)
        };

        cart.push(book);
        updateCart();

        button.textContent = "Added";
        button.classList.add("added");

        setTimeout(() => {
            button.textContent = "Add to cart";
            button.classList.remove("added");
        }, 900);
    });
});

document.querySelectorAll(".favorite-btn").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".book-card");

        const book = {
            title: card.dataset.title
        };

        const index = favorites.findIndex(item => item.title === book.title);

        if (index === -1) {
            favorites.push(book);
            button.classList.add("active");
            button.querySelector("i").className = "fa-solid fa-heart";
        } else {
            favorites.splice(index, 1);
            button.classList.remove("active");
            button.querySelector("i").className = "fa-regular fa-heart";
        }

        updateFavorites();
    });
});

function openPanel(panel) {
    cartPanel.classList.remove("open");
    favoritesPanel.classList.remove("open");

    panel.classList.add("open");
    overlay.classList.add("show");
}

function closePanels() {
    cartPanel.classList.remove("open");
    favoritesPanel.classList.remove("open");
    overlay.classList.remove("show");
}

document.querySelector("#cart-open").addEventListener("click", () => {
    openPanel(cartPanel);
});

document.querySelector("#cart-open-2").addEventListener("click", () => {
    openPanel(cartPanel);
});

document.querySelector("#favorites-open").addEventListener("click", () => {
    openPanel(favoritesPanel);
});

document.querySelector("#favorites-open-2").addEventListener("click", () => {
    openPanel(favoritesPanel);
});

document.querySelector("#cart-close").addEventListener("click", closePanels);
document.querySelector("#favorites-close").addEventListener("click", closePanels);
overlay.addEventListener("click", closePanels);

document.querySelector("#cart-clear").addEventListener("click", () => {
    cart = [];
    updateCart();

    document.querySelectorAll(".add-cart").forEach(button => {
        button.textContent = "Add to cart";
        button.classList.remove("added");
    });
});

document.querySelector("#favorites-clear").addEventListener("click", () => {
    favorites = [];
    updateFavorites();

    document.querySelectorAll(".favorite-btn").forEach(button => {
        button.classList.remove("active");
        button.querySelector("i").className = "fa-regular fa-heart";
    });
});

document.querySelector(".newsletter-form").addEventListener("submit", event => {
    event.preventDefault();

    document.querySelector("#newsletter-message").textContent =
        "Thank you for subscribing!";

    event.target.reset();
});

updateCart();
updateFavorites();