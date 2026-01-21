// script.js

// Product data for products.html page
const productsData = [
  { id: 1, name: "Apples", category: "fruits", price: "AED 3.99 / kg", img: "assets/redapples.jpg", page: "apple.html" },
  { id: 2, name: "Bananas", category: "fruits", price: "AED 2.49 / kg", img: "assets/bananas.jpg", page: "banana.html" },
  { id: 3, name: "Carrots", category: "vegetables", price: "AED 1.99 / kg", img: "assets/carrots.jpg", page: "carrot.html" },
  { id: 4, name: "Broccoli", category: "vegetables", price: "AED 2.25 / kg", img: "assets/brocoli.jpg", page: "brocolli.html" },
  { id: 5, name: "Milk", category: "dairy", price: "AED 1.49 / liter", img: "assets/milk.jpg", page: "milk.html" },
  { id: 6, name: "Cheddar Cheese", category: "dairy", price: "AED 4.99 / pack", img: "assets/cheese.jpg", page: "cheese.html" },
  { id: 7, name: "Wholegrain Bread", category: "bakery", price: "AED 2.50 / pack", img: "assets/bread.jpg", page: "bread.html" },
  { id: 8, name: "Croissants", category: "bakery", price: "AED 3.99 / pack", img: "assets/croissant.jpg", page: "croissant.html" },
  { id: 9, name: "Oranges", category: "fruits", price: "AED 1.59 / kg", img: "assets/orange.jpg", page: "orange.html" },
  { id: 10, name: "Watermelon", category: "fruits", price: "AED 1.99 / kg", img: "assets/watermelon.jpg", page: "watermelon.html" },
  { id: 11, name: "Potatoes", category: "vegetables", price: "AED 0.99 / kg", img: "assets/potato.jpg", page: "potato.html" },
  { id: 12, name: "Onions", category: "vegetables", price: "AED 1.49 / kg", img: "assets/onion.jpg", page: "onion.html" },
  { id: 13, name: "Paneer", category: "dairy", price: "AED 1.99 / pack", img: "assets/paneer.jpg", page: "paneer.html" },
  { id: 14, name: "Butter", category: "dairy", price: "AED 1.00 / pack", img: "assets/butter.jpg", page: "butter.html" },
  { id: 15, name: "Cake", category: "bakery", price: "AED 20.00 / piece", img: "assets/cake.jpg", page: "cake.html" },
  { id: 16, name: "French Toast", category: "bakery", price: "AED 10.00 / pack", img: "assets/toast.jpg", page: "toast.html" },
];

// DOM Elements
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const toggleDarkBtn = document.getElementById("toggle-dark");
const topBtn = document.getElementById("topBtn");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// CART FUNCTIONS
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || {};
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(button) {
  const product = button.closest(".product-card");
  const name = product.dataset.name;

  let cart = getCart();
  cart[name] = 1;
  saveCart(cart);

  button.classList.add("hidden");
  product.querySelector(".quantity-controls").classList.remove("hidden");
}

function increaseQty(button) {
  const product = button.closest(".product-card");
  const name = product.dataset.name;

  const qtySpan = button.parentElement.querySelector(".qty");
  let qty = parseInt(qtySpan.textContent) + 1;
  qtySpan.textContent = qty;

  let cart = getCart();
  cart[name] = qty;
  saveCart(cart);
}

function decreaseQty(button) {
  const product = button.closest(".product-card");
  const name = product.dataset.name;

  const controls = button.parentElement;
  const qtySpan = controls.querySelector(".qty");
  let qty = parseInt(qtySpan.textContent);

  let cart = getCart();

  if (qty > 1) {
    qty--;
    qtySpan.textContent = qty;
    cart[name] = qty;
  } else {
    controls.classList.add("hidden");
    product.querySelector(".add-btn").classList.remove("hidden");
    delete cart[name];
    qtySpan.textContent = 1;
  }

  saveCart(cart);
}

// STICKY NAVBAR + TOP BUTTON
document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  topBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// DARK MODE
toggleDarkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    toggleDarkBtn.textContent = "☀️";
    localStorage.setItem("darkMode", "enabled");
  } else {
    toggleDarkBtn.textContent = "🌙";
    localStorage.setItem("darkMode", "disabled");
  }
});

window.addEventListener("load", () => {
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark");
    if (toggleDarkBtn) toggleDarkBtn.textContent = "☀️";
  }
});

// PRODUCTS PAGE: Render + Filter + Search
function renderProducts(products) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = "";

  if (products.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  products.forEach((product) => {
    const productEl = document.createElement("article");
    productEl.classList.add("product-card");
    productEl.dataset.name = product.name;
    productEl.setAttribute("tabindex", "0");
    productEl.innerHTML = `
      <a href="${product.page}">
        <img src="${product.img}" alt="${product.name}" />
        <h2>${product.name}</h2>
        <p>${product.price}</p>
      </a>
      <button class="add-btn" onclick="addToCart(this)">Add to Cart</button>
      <div class="quantity-controls hidden">
        <button onclick="decreaseQty(this)">−</button>
        <span class="qty">1</span>
        <button onclick="increaseQty(this)">+</button>
      </div>
    `;
    grid.appendChild(productEl);
  });

  // Restore cart quantities after rendering
  const cart = getCart();
  document.querySelectorAll(".product-card").forEach((product) => {
    const name = product.dataset.name;
    if (cart[name]) {
      product.querySelector(".add-btn").classList.add("hidden");
      product.querySelector(".quantity-controls").classList.remove("hidden");
      product.querySelector(".qty").textContent = cart[name];
    }
  });
}

function filterByCategory(category) {
  return category === "all"
    ? productsData
    : productsData.filter((product) => product.category === category);
}

function searchProducts(query, products) {
  return products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
}

function initProductsPage() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("search-input");

  if (!searchInput || filterButtons.length === 0) return;

  let currentCategory = "all";

  renderProducts(productsData);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      currentCategory = btn.dataset.category;
      const filtered = filterByCategory(currentCategory);
      const finalList = searchProducts(searchInput.value, filtered);
      renderProducts(finalList);
    });
  });

  searchInput.addEventListener("input", () => {
    const filtered = filterByCategory(currentCategory);
    const finalList = searchProducts(searchInput.value, filtered);
    renderProducts(finalList);
  });
}

// Newsletter form
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletter-email");
    if (!emailInput.value) {
      alert("Please enter a valid email address.");
      return;
    }
    alert(`Thank you for subscribing, ${emailInput.value}!`);
    newsletterForm.reset();
  });
}

// Contact form
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      return;
    }
    alert(`Thanks for your message, ${name}! We'll get back to you shortly.`);
    contactForm.reset();
  });
}

// Initialize products page if on that page
window.addEventListener("load", () => {
  if (document.getElementById("product-grid")) {
    initProductsPage();
  }
});

// FAQ toggle
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  questionBtn.addEventListener("click", () => {
    faqItems.forEach((el) => {
      if (el !== item) {
        el.classList.remove("active");
        el.querySelector(".icon").textContent = "+";
      }
    });
    const icon = item.querySelector(".icon");
    if (item.classList.contains("active")) {
      item.classList.remove("active");
      icon.textContent = "+";
    } else {
      item.classList.add("active");
      icon.textContent = "−";
    }
  });
});

