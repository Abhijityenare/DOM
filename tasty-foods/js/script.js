// ================= TASTY FOODS INTERACTIONS =================
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const foodCards = document.querySelectorAll(".food-card");
  const viewAllBtn = document.getElementById("viewAllBtn");
  const toastEl = document.getElementById("toast");

  // Cart elements
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");
  const checkoutBtn = document.getElementById("checkoutBtn");

  // Modal elements
  const tableModal = document.getElementById("tableModal");
  const openTableBtn = document.getElementById("openTableBtn");
  const closeTableBtn = document.getElementById("closeTableBtn");
  const tableForm = document.getElementById("tableForm");
  const subscribeForm = document.getElementById("subscribeForm");

  let toastTimer = null;
  let showAll = false;
  let cart = [];

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // ---------- Mobile Navigation ----------
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Filter Tabs ----------
  function applyFilter(category) {
    filterTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.category === category);
    });

    foodCards.forEach((card) => {
      const isExtra = card.classList.contains("is-extra");
      const matches = category === "all" || card.dataset.category === category;

      if (category === "all") {
        card.classList.remove("is-hidden");
        if (isExtra) card.classList.toggle("is-shown", showAll);
      } else {
        card.classList.toggle("is-hidden", !matches);
        if (isExtra) card.classList.toggle("is-shown", matches);
      }
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      applyFilter(tab.dataset.category);
    });
  });

  // Jump links from Category Bar, Promo Strip, and Footer
  document.querySelectorAll("[data-jump-category]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const cat = el.dataset.jumpCategory;
      if (cat) {
        const target = document.getElementById("menu");
        if (target) {
          e.preventDefault();
          applyFilter(cat === "fries" ? "all" : cat);
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // View All Products toggle
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      showAll = !showAll;
      applyFilter("all");
      viewAllBtn.textContent = showAll ? "Show Less" : "View All Products";
    });
  }

  // ---------- Wishlist Toggle ----------
  document.querySelectorAll(".wish-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const active = btn.classList.toggle("active");
      const card = btn.closest(".food-card");
      const name = card ? card.dataset.name : "Item";
      showToast(active ? `${name} saved to wishlist!` : `${name} removed from wishlist.`);
    });
  });

  // ---------- Cart Logic ----------
  function openCart() {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

    cartCountEl.textContent = String(totalQty);
    cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Add something delicious!</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" />
          <div>
            <h5>${item.name}</h5>
            <small>$${(item.price * item.qty).toFixed(2)}</small>
            <div class="qty-ctrl">
              <button type="button" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button type="button" class="cart-remove" data-action="remove" data-id="${item.id}" aria-label="Remove item">&times;</button>
        </div>`
      )
      .join("");
  }

  function addToCart(card) {
    const id = card.dataset.id;
    const name = card.dataset.name;
    const price = parseFloat(card.dataset.price);
    const img = card.dataset.img;

    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, name, price, img, qty: 1 });
    }

    renderCart();
    showToast(`${name} added to cart!`);

    const btn = card.querySelector(".add-cart-btn");
    if (btn) {
      const label = btn.querySelector("span");
      btn.classList.add("is-added");
      if (label) label.textContent = "Added!";
      setTimeout(() => {
        btn.classList.remove("is-added");
        if (label) label.textContent = "Add to Cart";
      }, 1100);
    }
  }

  foodCards.forEach((card) => {
    const addBtn = card.querySelector(".add-cart-btn");
    const quickBtn = card.querySelector(".quick-btn");
    if (addBtn) addBtn.addEventListener("click", () => addToCart(card));
    if (quickBtn) quickBtn.addEventListener("click", () => {
      addToCart(card);
      openCart();
    });
  });

  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", (e) => {
      const target = e.target.closest("button[data-action]");
      if (!target) return;
      const { action, id } = target.dataset;
      const item = cart.find((i) => i.id === id);
      if (!item) return;

      if (action === "inc") item.qty += 1;
      if (action === "dec") item.qty -= 1;
      if (action === "remove" || item.qty <= 0) {
        cart = cart.filter((i) => i.id !== id);
      }
      renderCart();
    });
  }

  if (openCartBtn) openCartBtn.addEventListener("click", openCart);
  if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
      }
      cart = [];
      renderCart();
      closeCart();
      showToast("Order placed! Your food will arrive in ~30 mins.");
    });
  }

  // ---------- Book a Table Modal ----------
  function openModal() {
    tableModal.classList.add("open");
  }

  function closeModal() {
    tableModal.classList.remove("open");
  }

  if (openTableBtn) openTableBtn.addEventListener("click", openModal);
  if (closeTableBtn) closeTableBtn.addEventListener("click", closeModal);
  if (tableModal) {
    tableModal.addEventListener("click", (e) => {
      if (e.target === tableModal) closeModal();
    });
  }

  if (tableForm) {
    tableForm.addEventListener("submit", (e) => {
      e.preventDefault();
      tableForm.reset();
      closeModal();
      showToast("Table reserved! We look forward to hosting you.");
    });
  }

  // ---------- Newsletter Form ----------
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      subscribeForm.reset();
      showToast("Subscribed! Welcome to Tasty Foods updates.");
    });
  }
});
