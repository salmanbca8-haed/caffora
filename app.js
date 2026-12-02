(() => {
  "use strict";

  const products = [
    { id: "espresso", name: "Espresso", category: "Espresso", description: "A bold, beautiful little shot with a golden crema.", prices: { Small: 120, Regular: 150 }, art: ["#e8d5be", "#c79a69", "espresso"] },
    { id: "double-espresso", name: "Double Espresso", category: "Espresso", description: "Twice the depth, with a lingering chocolate finish.", prices: { Small: 170, Regular: 200 }, art: ["#dfcdb9", "#b98053", "espresso"] },
    { id: "americano", name: "Americano", category: "Espresso", description: "Espresso opened up with hot water. Clean and rich.", prices: { Small: 150, Regular: 180, Large: 210 }, art: ["#e5d6c4", "#c39668", "americano"] },
    { id: "cappuccino", name: "Cappuccino", category: "Milk Coffee", description: "Silky steamed milk, espresso, and a soft cloud of foam.", prices: { Small: 180, Regular: 210, Large: 240 }, art: ["#eadac8", "#bd9671", "cappuccino"] },
    { id: "cafe-latte", name: "Café Latte", category: "Milk Coffee", description: "A mellow espresso hug under a layer of silky milk.", prices: { Small: 190, Regular: 220, Large: 250 }, art: ["#e6d7c5", "#c49670", "latte"] },
    { id: "flat-white", name: "Flat White", category: "Milk Coffee", description: "Velvety microfoam and a beautifully balanced double shot.", prices: { Small: 190, Regular: 220 }, art: ["#dfc9b0", "#b8845b", "flat"] },
    { id: "mocha", name: "Mocha", category: "Milk Coffee", description: "Deep cocoa meets espresso and creamy, steamed milk.", prices: { Small: 210, Regular: 240, Large: 270 }, art: ["#e5ccb5", "#ab7651", "mocha"] },
    { id: "iced-americano", name: "Iced Americano", category: "Cold Coffee", description: "Bright espresso, cool water, and plenty of ice.", prices: { Regular: 180, Large: 210 }, art: ["#d9e2dd", "#829f98", "iced"] },
    { id: "iced-latte", name: "Iced Latte", category: "Cold Coffee", description: "A refreshing swirl of espresso and chilled, creamy milk.", prices: { Regular: 220, Large: 250 }, art: ["#e4ddd0", "#a9b5aa", "iced"] },
    { id: "cold-coffee", name: "Cold Coffee", category: "Cold Coffee", description: "A cool, creamy classic blended just the way you love.", prices: { Regular: 230, Large: 260 }, art: ["#ded4c8", "#ae8162", "cold"] },
    { id: "cold-brew", name: "Cold Brew", category: "Cold Coffee", description: "Slow-steeped for 18 hours. Smooth, mellow, and lovely.", prices: { Regular: 240, Large: 280 }, art: ["#d5e0dc", "#799b91", "brew"] },
    { id: "caramel-macchiato", name: "Caramel Macchiato", category: "Specialty", description: "Espresso, vanilla-kissed milk, and a caramel finish.", prices: { Small: 240, Regular: 270, Large: 300 }, art: ["#ead7c0", "#c08a5a", "caramel"] },
    { id: "vanilla-latte", name: "Vanilla Latte", category: "Specialty", description: "A little vanilla sweetness in a comforting latte.", prices: { Small: 220, Regular: 250, Large: 280 }, art: ["#eee0ca", "#c4a477", "vanilla"] },
    { id: "signature-brewvista", name: "Signature Brew", category: "Specialty", description: "Our house blend, made slowly. Your new little ritual.", prices: { Small: 250, Regular: 290, Large: 330 }, art: ["#e8d2b7", "#bd8754", "signature"] }
  ];
  const categories = ["All", "Espresso", "Milk Coffee", "Cold Coffee", "Specialty"];
  const orderStatuses = Object.freeze(["Order Received", "Sent to Kitchen", "Preparing", "Ready for Serving", "Served"]);
  const fortunes = [
    "A beautiful day begins with a perfect cup of coffee.",
    "Your next big idea may arrive with your next sip.",
    "Good things take time. Great coffee is worth the wait.",
    "Today is a good day to try something new.",
    "Happiness is brewed one cup at a time.",
    "Your smile is the secret ingredient to someone's day.",
    "A little patience brings wonderful things.",
    "Your next adventure starts with a single step.",
    "Success is brewing. Keep going!",
    "Make today as special as your favourite coffee.",
    "The best plans sometimes begin with a coffee break.",
    "Your kindness will come back around, with a little extra foam.",
    "A fresh perspective is closer than you think.",
    "You are one good decision away from a lovely day.",
    "Trust your instincts; they have excellent taste.",
    "A new opportunity is warming up just around the corner.",
    "Even small steps can lead to extraordinary places.",
    "Your future looks bright, and possibly a little frothy.",
    "Take the scenic route today. It pairs well with coffee.",
    "A good laugh is the perfect companion to a good latte.",
    "You have more strength than the Monday morning alarm.",
    "A little courage now can make a wonderful story later.",
    "The secret ingredient in your next success is showing up.",
    "Someone will remember the kindness you share today.",
    "Your next favourite thing may be one brave choice away.",
    "Great ideas love a quiet moment and a warm cup.",
    "You deserve the same patience you give everyone else.",
    "Today holds a small surprise with your name on it.",
    "Keep going; even the finest beans needed time to roast.",
    "Your good energy is contagious. Share it generously.",
    "The answer may arrive after you stop refreshing your inbox.",
    "You are doing better than your unfinished to-do list suggests.",
    "A delightful detour may become the best part of today.",
    "Your next chapter is going to be a page-turner.",
    "A warm cup and a deep breath can change the whole afternoon.",
    "You bring the perfect blend of heart and determination.",
    "The day gets better from here—it's practically steeping.",
    "Your next win is closer than the bottom of this coffee cup.",
    "Choose joy today. It is always a good roast.",
    "Good company, kind words, and coffee: you already have a recipe for a great day."
  ];
  const tttCoffeeMessages = [
    "Coffee first, victory next!",
    "You’re brewing up some serious skills!",
    "Every champion deserves a great cup of coffee.",
    "Your coffee is getting closer!",
    "One more game? Your coffee won’t mind!",
    "A perfect move pairs beautifully with a perfect brew.",
    "Keep your cool and your coffee warm.",
    "That was a latte fun!",
    "Good things come to those who play.",
    "Your next move is steeped in possibility."
  ];
  const fortuneRevealLimit = 3;
  const sizes = ["Small", "Regular", "Large"];
  const storageKeys = { cart: "brewvista.cart.v1", orders: "brewvista.orders.v1", customer: "brewvista.customer.v1" };
  const byId = (id) => document.getElementById(id);
  const grid = byId("product-grid");
  const filterList = byId("category-filters");
  const cartDrawer = byId("cart-drawer");
  const scrim = byId("scrim");
  const toast = byId("toast");
  let activeCategory = "All";
  let cart = readStorage(storageKeys.cart, []);
  let toastTimer;
  let countdownInterval;
  let currentOrder;
  let checkoutReturnFocus;
  let drawnFortunes = new Set();
  let fortuneRevealCount = 0;
  let fortuneTimers = [];
  let currentFortune = "";
  let tttMode = null;
  let tttDifficulty = "medium";
  let tttBoard = Array(9).fill(null);
  let tttCurrentPlayer = "cup";
  let tttFinished = false;
  let tttComputerThinking = false;
  let tttAiTimer = null;
  let tttScores = {
    computer: { cup: 0, bean: 0, draws: 0 },
    twoPlayer: { cup: 0, bean: 0, draws: 0 }
  };
  let tttSoundEnabled = readStorage("brewvista.ttt.sound.v1", false) === true;
  let tttAudioContext = null;

  function readStorage(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return parsed === null ? fallback : parsed;
    } catch (error) {
      console.warn(`Could not read local storage key "${key}".`, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Could not save local storage key "${key}".`, error);
      showToast("We couldn't save that on this device. Please check your browser storage and try again.");
      return false;
    }
  }

  function money(amount) {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function productById(id) {
    return products.find((product) => product.id === id);
  }

  function bindImageFallback(image) {
    const candidates = image.dataset.imageCandidates.split(",");
    let candidateIndex = 0;
    const updatePlaceholderNote = () => {
      const extension = image.src.split(".").pop().toLowerCase();
      const note = image.parentElement.querySelector(".image-note, .art-note");
      if (note) note.hidden = extension !== "svg";
    };
    image.addEventListener("load", updatePlaceholderNote);
    image.addEventListener("error", () => {
      candidateIndex += 1;
      if (candidateIndex >= candidates.length) return;
      image.src = `assets/images/${image.dataset.imageBase}.${candidates[candidateIndex]}`;
    });
    if (image.complete && image.naturalWidth > 0) updatePlaceholderNote();
  }

  function itemPrice(item) {
    const product = productById(item.productId);
    return product ? product.prices[item.size] || product.prices.Regular || product.prices.Small : 0;
  }

  function cartTotal() {
    return cart.reduce((total, item) => total + itemPrice(item) * item.quantity, 0);
  }

  function cartQuantity() {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }

  function makeArt(product, index) {
    const [background] = product.art;
    return `<div class="product-art" style="--art-bg:${background}" role="img" aria-label="Replaceable ${escapeHtml(product.name)} coffee image placeholder"><img src="assets/images/${product.id}.jpg" data-image-base="${product.id}" data-image-candidates="jpg,jpeg,svg" alt="" loading="${index < 4 ? "eager" : "lazy"}"><span class="art-note">IMAGE PLACEHOLDER · ${escapeHtml(product.name.toUpperCase())}</span></div>`;
  }

  function renderFilters() {
    filterList.innerHTML = categories.map((category) => `<button class="filter-button ${category === activeCategory ? "active" : ""}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${category === activeCategory}">${escapeHtml(category.toUpperCase())}</button>`).join("");
  }

  function renderProducts() {
    const filtered = activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory);
    byId("menu-count").textContent = `${String(filtered.length).padStart(2, "0")} BREWS`;
    grid.innerHTML = filtered.map((product, index) => {
      const availableSizes = Object.keys(product.prices);
      return `<article class="product-card" style="animation-delay:${Math.min(index * 45, 360)}ms">
        ${makeArt(product, index)}
        <p class="product-category">${escapeHtml(product.category.toUpperCase())}</p>
        <div class="product-title-row"><h3>${escapeHtml(product.name)}</h3><span class="product-price">${money(product.prices[availableSizes[0]])}</span></div>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <div class="product-options">
          <select class="product-select size-select" aria-label="${escapeHtml(product.name)} size" data-size-for="${product.id}">${availableSizes.map((size) => `<option value="${size}" ${size === "Regular" ? "selected" : ""}>${size}</option>`).join("")}</select>
          <select class="product-select qty-select" aria-label="${escapeHtml(product.name)} quantity" data-qty-for="${product.id}">${[1, 2, 3, 4, 5].map((quantity) => `<option value="${quantity}">Qty ${quantity}</option>`).join("")}</select>
        </div>
        <button class="add-button" type="button" data-add="${product.id}">ADD TO YOUR ORDER <span aria-hidden="true">＋</span></button>
      </article>`;
    }).join("");
    grid.querySelectorAll("img[data-image-base]").forEach(bindImageFallback);
  }

  function renderCart() {
    byId("cart-count").textContent = String(cartQuantity());
    byId("cart-fab").setAttribute("aria-label", `Open your order, ${cartQuantity()} items`);
    byId("cart-subtotal").textContent = money(cartTotal());
    byId("cart-lines").innerHTML = cart.map((item, index) => {
      const product = productById(item.productId);
      if (!product) return "";
      return `<article class="cart-line">
        <div><h3 class="cart-line-name">${escapeHtml(product.name)}</h3><p class="cart-line-meta">${escapeHtml(item.size)} · ${money(itemPrice(item))} each${item.customizations ? `<br>${escapeHtml(item.customizations)}` : ""}</p>
          <div class="line-controls"><div class="quantity-control"><button type="button" data-cart-quantity="${index}" data-delta="-1" aria-label="Decrease ${escapeHtml(product.name)} quantity">−</button><span>${item.quantity}</span><button type="button" data-cart-quantity="${index}" data-delta="1" aria-label="Increase ${escapeHtml(product.name)} quantity">+</button></div><button class="remove-line" type="button" data-remove="${index}">Remove</button></div>
        </div><span class="cart-line-price">${money(itemPrice(item) * item.quantity)}</span>
      </article>`;
    }).join("");
    const empty = cart.length === 0;
    byId("empty-cart").classList.toggle("visible", empty);
    byId("drawer-footer").hidden = empty;
    byId("checkout-button").disabled = empty;
    if (!writeStorage(storageKeys.cart, cart)) {
      cart = [];
    }
  }

  function updatePriceLabel(productId, size) {
    const product = productById(productId);
    const card = grid.querySelector(`[data-add="${productId}"]`);
    const price = card && card.closest(".product-card").querySelector(".product-price");
    if (product && price) price.textContent = money(product.prices[size]);
  }

  function addToCart(productId) {
    const product = productById(productId);
    const card = grid.querySelector(`[data-add="${productId}"]`).closest(".product-card");
    const size = card.querySelector(`[data-size-for="${productId}"]`).value;
    const quantity = Number(card.querySelector(`[data-qty-for="${productId}"]`).value);
    const existing = cart.find((item) => item.productId === productId && item.size === size && !item.customizations);
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else cart.push({ productId, size, quantity, customizations: "" });
    renderCart();
    showToast(`${product.name} added to your order.`);
    const button = card.querySelector(".add-button");
    button.classList.add("added");
    window.setTimeout(() => button.classList.remove("added"), 650);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function openDrawer() {
    scrim.hidden = false;
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    byId("cart-fab").setAttribute("aria-expanded", "true");
    byId("cart-drawer").querySelector("[data-close-drawer]").focus();
  }

  function closeDrawer() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    scrim.hidden = true;
    document.body.classList.remove("drawer-open");
    byId("cart-fab").setAttribute("aria-expanded", "false");
  }

  function renderCheckoutItems() {
    byId("checkout-items").innerHTML = cart.map((item, index) => {
      const product = productById(item.productId);
      if (!product) return "";
      const availableSizes = Object.keys(product.prices);
      return `<article class="checkout-item">
        <div><div class="checkout-item-name">${escapeHtml(product.name)}</div><div class="checkout-item-meta">${escapeHtml(product.category)}</div></div>
        <div class="checkout-item-price">${money(itemPrice(item) * item.quantity)}</div>
        <div class="checkout-item-controls"><select aria-label="${escapeHtml(product.name)} size" data-checkout-size="${index}">${availableSizes.map((size) => `<option value="${size}" ${size === item.size ? "selected" : ""}>${size}</option>`).join("")}</select><span class="checkout-qty">Qty ${item.quantity}</span></div>
      </article>`;
    }).join("");
    byId("checkout-total").textContent = money(cartTotal());
    const form = byId("order-form");
    const tableChoice = form.elements.table.value;
    const table = tableChoice === "other" ? form.elements.tableCustom.value : tableChoice;
    const customerDetails = [form.elements.name.value.trim(), form.elements.phone.value.trim(), table ? `Table ${String(table).padStart(2, "0")}` : ""].filter(Boolean);
    byId("checkout-summary-copy").textContent = customerDetails.length ? `Serving ${customerDetails.join(" · ")}.` : "Add your name, mobile, and table details above.";
  }

  function openCheckout() {
    if (!cart.length) return;
    checkoutReturnFocus = document.activeElement;
    closeDrawer();
    renderCheckoutItems();
    const customer = readStorage(storageKeys.customer, {});
    const form = byId("order-form");
    form.elements.name.value = customer.name || "";
    form.elements.phone.value = customer.phone || "";
    form.elements.table.value = customer.table ? (Number(customer.table) <= 10 ? customer.table : "other") : "";
    form.elements.tableCustom.value = customer.table && Number(customer.table) > 10 ? customer.table : "";
    form.elements.tableCustom.hidden = form.elements.table.value !== "other";
    form.elements.tableCustom.required = form.elements.table.value === "other";
    byId("checkout-layer").hidden = false;
    document.body.classList.add("modal-open");
    byId("form-error").hidden = true;
    window.setTimeout(() => form.elements.name.focus(), 0);
  }

  function closeCheckout() {
    byId("checkout-layer").hidden = true;
    document.body.classList.remove("modal-open");
    if (checkoutReturnFocus && typeof checkoutReturnFocus.focus === "function") checkoutReturnFocus.focus();
  }

  function validPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 13;
  }

  function createOrderId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return `BV-${window.crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    return `BV-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  }

  function submitOrder(event) {
    event.preventDefault();
    const form = byId("order-form");
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const tableChoice = String(formData.get("table") || "").trim();
    const table = tableChoice === "other" ? String(formData.get("tableCustom") || "").trim() : tableChoice;
    const error = byId("form-error");
    let validationMessage = "";
    if (!name) validationMessage = "Please enter your name so we know who to serve.";
    else if (!validPhone(phone)) validationMessage = "Please enter a valid mobile number with at least 10 digits.";
    else if (!table || !/^\d+$/.test(table) || Number(table) < 1 || Number(table) > 999) validationMessage = "Please choose or enter a valid table number before placing your order.";
    else if (!cart.length) validationMessage = "Your order is empty. Add a coffee before checkout.";
    if (validationMessage) {
      error.textContent = validationMessage;
      error.hidden = false;
      let invalid = null;
      if (!name) invalid = form.elements.name;
      else if (!validPhone(phone)) invalid = form.elements.phone;
      else if (!table || !/^\d+$/.test(table) || Number(table) < 1 || Number(table) > 999) invalid = tableChoice === "other" ? form.elements.tableCustom : form.elements.table;
      if (invalid) invalid.focus();
      return;
    }

    currentOrder = {
      id: createOrderId(),
      customer: { name, mobile: phone },
      tableNumber: Number(table),
      products: cart.map((item) => {
        const product = productById(item.productId);
        return { productId: item.productId, name: product.name, size: item.size, quantity: item.quantity, unitPrice: itemPrice(item), customizations: { sugar: formData.get("sugar"), milk: formData.get("milk"), specialInstructions: String(formData.get("instructions") || "").trim() } };
      }),
      total: cartTotal(),
      orderedAt: new Date().toISOString(),
      status: orderStatuses[0],
      estimatedPreparationMinutes: 10
    };

    const orders = readStorage(storageKeys.orders, []);
    orders.push(currentOrder);
    if (!writeStorage(storageKeys.orders, orders)) return;
    writeStorage(storageKeys.customer, { name, phone, table });
    cart = [];
    if (!writeStorage(storageKeys.cart, cart)) return;
    renderCart();
    closeCheckout();
    showConfirmation(currentOrder);
  }

  function showConfirmation(order) {
    byId("confirmation-layer").hidden = false;
    document.body.classList.add("modal-open");
    byId("confirmation-details").hidden = true;
    byId("video-screen").hidden = false;
    byId("video-order-id").textContent = `ORDER ${order.id}`;
    byId("video-order-short").textContent = order.id;
    byId("video-loading").hidden = false;
    byId("video-error").hidden = true;
    byId("video-continue").hidden = true;
    const video = byId("kitchen-video");
    video.currentTime = 0;
    video.play().then(() => {
      byId("video-loading").hidden = true;
    }).catch((error) => {
      console.warn("Kitchen video playback could not start.", error);
      byId("video-loading").hidden = true;
      byId("video-error").hidden = false;
      byId("video-continue").hidden = false;
    });
  }

  function finishVideo() {
    if (!currentOrder || byId("confirmation-layer").hidden || !byId("confirmation-details").hidden) return;
    byId("video-screen").hidden = true;
    byId("confirmation-details").hidden = false;
    renderConfirmation(currentOrder);
    startCountdown(currentOrder.estimatedPreparationMinutes * 60);
    byId("confirmation-layer").scrollTop = 0;
  }

  function renderConfirmation(order) {
    const coffeeNames = order.products.map((item) => `${item.quantity} × ${item.name}`).join(", ");
    byId("order-facts").innerHTML = [
      ["MADE FOR", escapeHtml(order.customer.name), ""],
      ["ORDER NUMBER", escapeHtml(order.id), "gold"],
      ["YOUR TABLE", `Table ${String(order.tableNumber).padStart(2, "0")}`, ""],
      ["YOUR COFFEE", escapeHtml(coffeeNames), ""],
      ["ORDER TOTAL", money(order.total), "gold"]
    ].map(([label, value, style]) => `<div><div class="fact-label">${label}</div><div class="fact-value ${style}">${value}</div></div>`).join("");
    byId("details-panel").innerHTML = `<div><b>Order:</b> ${escapeHtml(order.id)}</div><div><b>Placed:</b> ${new Date(order.orderedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</div>${order.products.map((item) => `<div><b>${item.quantity} × ${escapeHtml(item.name)}</b> · ${escapeHtml(item.size)} · ${money(item.unitPrice * item.quantity)}<br><span style="padding-left:12px">${escapeHtml(item.customizations.sugar)} sugar · ${escapeHtml(item.customizations.milk)} milk${item.customizations.specialInstructions ? ` · ${escapeHtml(item.customizations.specialInstructions)}` : ""}</span></div>`).join("")}<div><b>Status:</b> ${escapeHtml(order.status)} · saved locally on this device</div>`;
    byId("timer").textContent = "10:00";
    byId("timer-progress").style.transform = "scaleX(1)";
    byId("timer-message").textContent = "A little patience makes it taste even better.";
    byId("details-toggle").setAttribute("aria-expanded", "false");
    byId("details-toggle").innerHTML = 'VIEW ORDER DETAILS <span aria-hidden="true">＋</span>';
    byId("details-panel").hidden = true;
    resetFortuneExperience();
    resetTttSession();
  }

  function clearFortuneTimers() {
    fortuneTimers.forEach((timer) => window.clearTimeout(timer));
    fortuneTimers = [];
  }

  function scheduleFortuneAction(callback, delay) {
    const timer = window.setTimeout(() => {
      fortuneTimers = fortuneTimers.filter((activeTimer) => activeTimer !== timer);
      callback();
    }, delay);
    fortuneTimers.push(timer);
  }

  function resetFortuneExperience() {
    clearFortuneTimers();
    drawnFortunes = new Set();
    fortuneRevealCount = 0;
    currentFortune = "";
    byId("fortune-cookie").classList.remove("is-opening", "paper-emerging", "is-open");
    byId("fortune-prompt").textContent = "Your fortune is waiting!";
    byId("fortune-open").hidden = false;
    byId("fortune-open").disabled = false;
    byId("fortune-reveal").hidden = true;
    byId("fortune-reveal").classList.remove("is-visible");
    byId("fortune-message").textContent = "";
    byId("fortune-message").classList.remove("sparkle-active");
    byId("fortune-remaining").textContent = "";
    byId("fortune-another").disabled = false;
    byId("fortune-another").textContent = "GET ANOTHER FORTUNE";
    byId("fortune-status").textContent = "";
  }

  function revealFortune() {
    if (fortuneRevealCount >= fortuneRevealLimit) return;
    const available = fortunes.filter((fortune) => !drawnFortunes.has(fortune));
    if (!available.length) {
      byId("fortune-status").textContent = "You have discovered every CAFFORA fortune for this order.";
      return;
    }

    currentFortune = available[Math.floor(Math.random() * available.length)];
    drawnFortunes.add(currentFortune);
    fortuneRevealCount += 1;
    byId("fortune-open").hidden = true;
    byId("fortune-prompt").textContent = "A little fortune, just for you.";
    byId("fortune-message").textContent = currentFortune;
    byId("fortune-remaining").textContent = fortuneRevealCount < fortuneRevealLimit
      ? `${fortuneRevealLimit - fortuneRevealCount} more ${fortuneRevealLimit - fortuneRevealCount === 1 ? "fortune" : "fortunes"} for this order.`
      : "That’s all 3 fortunes for this order.";
    byId("fortune-another").disabled = fortuneRevealCount >= fortuneRevealLimit;
    if (fortuneRevealCount >= fortuneRevealLimit) byId("fortune-another").textContent = "ALL 3 FORTUNES FOUND";

    const reveal = byId("fortune-reveal");
    const paperCard = byId("fortune-message");
    reveal.hidden = false;
    reveal.classList.remove("is-visible");
    paperCard.classList.remove("sparkle-active");
    window.requestAnimationFrame(() => {
      reveal.classList.add("is-visible");
      void paperCard.offsetWidth;
      paperCard.classList.add("sparkle-active");
    });
    byId("fortune-status").textContent = `Your CAFFORA fortune: ${currentFortune}`;
  }

  function openFortune() {
    if (fortuneRevealCount > 0 || byId("fortune-open").disabled) return;
    byId("fortune-open").disabled = true;
    byId("fortune-prompt").textContent = "A little magic is unfolding…";
    byId("fortune-cookie").classList.add("is-opening");
    scheduleFortuneAction(() => byId("fortune-cookie").classList.add("paper-emerging"), 380);
    scheduleFortuneAction(() => byId("fortune-cookie").classList.add("is-open"), 820);
    scheduleFortuneAction(revealFortune, 1320);
  }

  async function shareFortune() {
    if (!currentFortune) return;
    const text = `☕ My CAFFORA Fortune:\n\n${currentFortune}\n\nA little happiness is brewing at CAFFORA!`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "My CAFFORA Fortune", text });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
        console.warn("Native sharing failed; trying clipboard sharing.", error);
      }
    }

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") throw new Error("Clipboard API is unavailable.");
      await navigator.clipboard.writeText(text);
      showToast("Your fortune has been copied to the clipboard.");
      return;
    } catch (error) {
      console.warn("Clipboard sharing failed; trying the compatibility copy method.", error);
    }

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.append(textArea);
    textArea.select();
    try {
      if (!document.execCommand("copy")) throw new Error("The browser did not copy the fortune.");
      showToast("Your fortune has been copied to the clipboard.");
    } catch (error) {
      console.error("Could not copy the fortune.", error);
      showToast("Sharing and clipboard copy are unavailable in this browser.");
    } finally {
      textArea.remove();
    }
  }

  function resetTttSession() {
    window.clearTimeout(tttAiTimer);
    tttAiTimer = null;
    tttMode = null;
    tttDifficulty = "medium";
    tttBoard = Array(9).fill(null);
    tttCurrentPlayer = "cup";
    tttFinished = false;
    tttComputerThinking = false;
    tttScores = {
      computer: { cup: 0, bean: 0, draws: 0 },
      twoPlayer: { cup: 0, bean: 0, draws: 0 }
    };
    byId("ttt-difficulty").value = tttDifficulty;
    byId("ttt-difficulty-wrap").hidden = false;
    byId("ttt-mode-picker").hidden = false;
    byId("ttt-play-area").hidden = true;
    byId("ttt-result").hidden = true;
    byId("ttt-play-again").hidden = true;
    byId("ttt-turn").textContent = "";
    updateTttSoundButton();
    renderTttBoard();
  }

  function updateTttSoundButton() {
    const button = byId("ttt-sound-toggle");
    button.textContent = tttSoundEnabled ? "SOUND ON" : "SOUND OFF";
    button.setAttribute("aria-pressed", String(tttSoundEnabled));
  }

  function renderTttScoreboard() {
    if (!tttMode) return;
    const scores = tttScores[tttMode];
    const labels = tttMode === "computer"
      ? [["cup", "YOUR WINS"], ["bean", "COMPUTER WINS"], ["draws", "DRAWS"]]
      : [["cup", "PLAYER 1 WINS"], ["bean", "PLAYER 2 WINS"], ["draws", "DRAWS"]];
    byId("ttt-scoreboard").innerHTML = labels.map(([key, label]) => `<div class="ttt-score"><strong>${scores[key]}</strong><span>${label}</span></div>`).join("");
  }

  function getTttWinner(board) {
    const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (const cells of lines) {
      const symbol = board[cells[0]];
      if (symbol && symbol === board[cells[1]] && symbol === board[cells[2]]) return { symbol, cells };
    }
    return null;
  }

  function renderTttBoard(winningCells) {
    const winning = winningCells || [];
    byId("ttt-board").querySelectorAll("[data-ttt-cell]").forEach((cell) => {
      const index = Number(cell.dataset.tttCell);
      const symbol = tttBoard[index];
      cell.textContent = symbol === "cup" ? "☕" : symbol === "bean" ? "🫘" : "";
      cell.classList.toggle("is-cup", symbol === "cup");
      cell.classList.toggle("is-bean", symbol === "bean");
      cell.classList.toggle("is-winning", winning.includes(index));
      cell.disabled = tttFinished || tttComputerThinking || Boolean(symbol) || (tttMode === "computer" && tttCurrentPlayer === "bean");
      cell.setAttribute("aria-label", symbol
        ? `Cell ${index + 1}, ${symbol === "cup" ? "Coffee Cup" : "Coffee Bean"}`
        : `Cell ${index + 1}, empty`);
    });
  }

  function currentTttTurnMessage() {
    if (tttMode === "computer") return tttCurrentPlayer === "cup" ? "Your turn — place a Coffee Cup." : "CAFFORA is choosing a Coffee Bean…";
    return tttCurrentPlayer === "cup" ? "Player 1’s turn — Coffee Cup." : "Player 2’s turn — Coffee Bean.";
  }

  function startNewTttGame(statusMessage) {
    window.clearTimeout(tttAiTimer);
    tttAiTimer = null;
    tttBoard = Array(9).fill(null);
    tttCurrentPlayer = "cup";
    tttFinished = false;
    tttComputerThinking = false;
    byId("ttt-result").hidden = true;
    byId("ttt-play-again").hidden = true;
    byId("ttt-turn").textContent = statusMessage || currentTttTurnMessage();
    renderTttBoard();
    renderTttScoreboard();
  }

  function chooseRandomMove(moves) {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  function findTttWinningMove(symbol, moves) {
    for (const move of moves) {
      tttBoard[move] = symbol;
      const wins = Boolean(getTttWinner(tttBoard));
      tttBoard[move] = null;
      if (wins) return move;
    }
    return null;
  }

  function scoreTttPosition(board, player, depth) {
    const winner = getTttWinner(board);
    if (winner) return winner.symbol === "bean" ? 10 - depth : depth - 10;
    const moves = board.map((symbol, index) => symbol ? -1 : index).filter((index) => index >= 0);
    if (!moves.length) return 0;

    const maximizing = player === "bean";
    let bestScore = maximizing ? -Infinity : Infinity;
    for (const move of moves) {
      board[move] = player;
      const score = scoreTttPosition(board, maximizing ? "cup" : "bean", depth + 1);
      board[move] = null;
      bestScore = maximizing ? Math.max(bestScore, score) : Math.min(bestScore, score);
    }
    return bestScore;
  }

  function chooseTttComputerMove() {
    const moves = tttBoard.map((symbol, index) => symbol ? -1 : index).filter((index) => index >= 0);
    if (tttDifficulty === "easy") return chooseRandomMove(moves);

    const winningMove = findTttWinningMove("bean", moves);
    if (winningMove !== null) return winningMove;
    const blockingMove = findTttWinningMove("cup", moves);
    if (blockingMove !== null) return blockingMove;
    if (tttDifficulty === "medium") {
      if (moves.includes(4)) return 4;
      const corners = moves.filter((move) => [0, 2, 6, 8].includes(move));
      return corners.length ? chooseRandomMove(corners) : chooseRandomMove(moves);
    }

    let bestScore = -Infinity;
    const bestMoves = [];
    for (const move of moves) {
      tttBoard[move] = "bean";
      const score = scoreTttPosition(tttBoard, "cup", 1);
      tttBoard[move] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMoves.length = 0;
        bestMoves.push(move);
      } else if (score === bestScore) {
        bestMoves.push(move);
      }
    }
    return chooseRandomMove(bestMoves);
  }

  function finishTttGame(winner, winningCells) {
    tttFinished = true;
    tttComputerThinking = false;
    window.clearTimeout(tttAiTimer);
    tttAiTimer = null;
    const scores = tttScores[tttMode];
    const result = byId("ttt-result");
    let resultType;
    let title;
    let detail;
    let sound;

    if (!winner) {
      scores.draws += 1;
      resultType = "draw";
      title = "A perfect tie! Both of you are CAFFORA champions!";
      detail = "Nobody backs down from a well-brewed challenge.";
      sound = "draw";
      byId("ttt-celebration").textContent = "✦  ☕  ✦";
    } else if (tttMode === "computer" && winner === "bean") {
      scores.bean += 1;
      resultType = "loss";
      title = "Almost! The next cup of coffee might bring you luck!";
      detail = "The CAFFORA bean got this round. Your next game is a fresh start.";
      sound = "loss";
      byId("ttt-celebration").textContent = "🫘";
    } else {
      scores[winner] += 1;
      resultType = "win";
      title = "Amazing! You’re the CAFFORA Champion!";
      detail = tttMode === "twoPlayer"
        ? `${winner === "cup" ? "Player 1 (Coffee Cup)" : "Player 2 (Coffee Bean)"} wins this round!`
        : "A perfectly played round. Enjoy that winning feeling!";
      sound = "win";
      byId("ttt-celebration").textContent = "✦  ☕  ✦";
    }

    result.classList.remove("is-win", "is-loss", "is-draw");
    result.classList.add(`is-${resultType}`);
    byId("ttt-result-title").textContent = title;
    byId("ttt-result-detail").textContent = detail;
    byId("ttt-coffee-message").textContent = chooseRandomMove(tttCoffeeMessages);
    byId("ttt-turn").textContent = "Round complete — enjoy your CAFFORA moment.";
    result.hidden = false;
    byId("ttt-play-again").hidden = false;
    renderTttBoard(winningCells);
    renderTttScoreboard();
    playTttSound(sound);
  }

  function playTttMove(index) {
    if (!tttMode || tttFinished || tttComputerThinking || index < 0 || index > 8 || tttBoard[index] !== null) return;
    if (tttMode === "computer" && tttCurrentPlayer !== "cup") return;
    tttBoard[index] = tttCurrentPlayer;
    playTttSound("place");
    const result = getTttWinner(tttBoard);
    if (result) {
      finishTttGame(result.symbol, result.cells);
      return;
    }
    if (tttBoard.every(Boolean)) {
      finishTttGame(null, []);
      return;
    }

    if (tttMode === "computer") {
      tttCurrentPlayer = "bean";
      tttComputerThinking = true;
      byId("ttt-turn").textContent = currentTttTurnMessage();
      renderTttBoard();
      tttAiTimer = window.setTimeout(() => {
        tttAiTimer = null;
        const computerMove = chooseTttComputerMove();
        if (computerMove === undefined) {
          finishTttGame(null, []);
          return;
        }
        tttBoard[computerMove] = "bean";
        tttComputerThinking = false;
        playTttSound("place");
        const computerResult = getTttWinner(tttBoard);
        if (computerResult) {
          finishTttGame(computerResult.symbol, computerResult.cells);
          return;
        }
        if (tttBoard.every(Boolean)) {
          finishTttGame(null, []);
          return;
        }
        tttCurrentPlayer = "cup";
        byId("ttt-turn").textContent = currentTttTurnMessage();
        renderTttBoard();
      }, 420);
      return;
    }

    tttCurrentPlayer = tttCurrentPlayer === "cup" ? "bean" : "cup";
    byId("ttt-turn").textContent = currentTttTurnMessage();
    renderTttBoard();
  }

  function chooseTttMode(mode) {
    if (mode !== "computer" && mode !== "twoPlayer") return;
    tttMode = mode;
    byId("ttt-mode-picker").hidden = true;
    byId("ttt-play-area").hidden = false;
    byId("ttt-difficulty-wrap").hidden = mode !== "computer";
    startNewTttGame();
  }

  function changeTttMode() {
    window.clearTimeout(tttAiTimer);
    tttAiTimer = null;
    tttComputerThinking = false;
    tttMode = null;
    byId("ttt-mode-picker").hidden = false;
    byId("ttt-play-area").hidden = true;
  }

  function toggleTttSound() {
    tttSoundEnabled = !tttSoundEnabled;
    writeStorage("brewvista.ttt.sound.v1", tttSoundEnabled);
    updateTttSoundButton();
    if (!tttSoundEnabled) return;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (AudioContextConstructor && !tttAudioContext) tttAudioContext = new AudioContextConstructor();
    if (tttAudioContext && tttAudioContext.state === "suspended") {
      tttAudioContext.resume().catch((error) => console.warn("Game sound could not be enabled.", error));
    }
  }

  function playTttSound(type) {
    if (!tttSoundEnabled) return;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;
    try {
      if (!tttAudioContext) tttAudioContext = new AudioContextConstructor();
      if (tttAudioContext.state === "suspended") {
        tttAudioContext.resume().catch((error) => console.warn("Game sound playback was blocked.", error));
      }
      const notes = {
        place: [440],
        win: [523, 659, 784],
        draw: [440, 392],
        loss: [349, 294]
      }[type] || [440];
      notes.forEach((frequency, index) => {
        const oscillator = tttAudioContext.createOscillator();
        const volume = tttAudioContext.createGain();
        const start = tttAudioContext.currentTime + index * 0.1;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, start);
        volume.gain.setValueAtTime(0.0001, start);
        volume.gain.exponentialRampToValueAtTime(0.06, start + 0.02);
        volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
        oscillator.connect(volume);
        volume.connect(tttAudioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.19);
      });
    } catch (error) {
      console.warn("Game sound could not be played.", error);
    }
  }

  function startCountdown(totalSeconds) {
    window.clearInterval(countdownInterval);
    const deadline = Date.now() + totalSeconds * 1000;
    const update = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      byId("timer").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      byId("timer-progress").style.transform = `scaleX(${remaining / totalSeconds})`;
      if (remaining === 0) {
        byId("timer-message").textContent = "YOUR COFFEE SHOULD BE READY! Please ask a barista if you need an update.";
        window.clearInterval(countdownInterval);
      }
    };
    update();
    countdownInterval = window.setInterval(update, 250);
  }

  function shopMore() {
    clearFortuneTimers();
    window.clearInterval(countdownInterval);
    window.clearTimeout(tttAiTimer);
    tttAiTimer = null;
    const video = byId("kitchen-video");
    video.pause();
    byId("confirmation-layer").hidden = true;
    document.body.classList.remove("modal-open");
    cart = [];
    renderCart();
    activeCategory = "All";
    renderFilters();
    renderProducts();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    showToast("Your next cup is just a little further down.");
  }

  filterList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderFilters();
    renderProducts();
  });

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });
  grid.addEventListener("change", (event) => {
    if (event.target.matches("[data-size-for]")) updatePriceLabel(event.target.dataset.sizeFor, event.target.value);
  });

  byId("cart-fab").addEventListener("click", openDrawer);
  byId("cart-lines").addEventListener("click", (event) => {
    const quantityButton = event.target.closest("[data-cart-quantity]");
    const removeButton = event.target.closest("[data-remove]");
    if (quantityButton) {
      const index = Number(quantityButton.dataset.cartQuantity);
      cart[index].quantity += Number(quantityButton.dataset.delta);
      if (cart[index].quantity <= 0) cart.splice(index, 1);
      renderCart();
    } else if (removeButton) {
      cart.splice(Number(removeButton.dataset.remove), 1);
      renderCart();
    }
  });
  document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", closeDrawer));
  scrim.addEventListener("click", closeDrawer);
  byId("checkout-button").addEventListener("click", openCheckout);
  byId("checkout-items").addEventListener("change", (event) => {
    if (!event.target.matches("[data-checkout-size]")) return;
    const index = Number(event.target.dataset.checkoutSize);
    cart[index].size = event.target.value;
    renderCart();
    renderCheckoutItems();
  });
  byId("order-form").addEventListener("submit", submitOrder);
  byId("order-form").elements.table.addEventListener("change", () => {
    const customTable = byId("table-custom");
    const isCustom = byId("table-select").value === "other";
    customTable.hidden = !isCustom;
    customTable.required = isCustom;
    if (isCustom) customTable.focus();
    renderCheckoutItems();
  });
  byId("table-custom").addEventListener("input", renderCheckoutItems);
  ["name", "phone"].forEach((field) => byId("order-form").elements[field].addEventListener("input", renderCheckoutItems));
  document.querySelectorAll("[data-close-checkout]").forEach((button) => button.addEventListener("click", closeCheckout));
  byId("checkout-layer").addEventListener("click", (event) => { if (event.target === byId("checkout-layer")) closeCheckout(); });
  byId("kitchen-video").addEventListener("ended", finishVideo);
  byId("kitchen-video").addEventListener("error", () => {
    byId("video-loading").hidden = true;
    byId("video-error").hidden = false;
    byId("video-continue").hidden = false;
  });
  byId("video-continue").addEventListener("click", finishVideo);
  byId("shop-more").addEventListener("click", shopMore);
  byId("fortune-open").addEventListener("click", openFortune);
  byId("fortune-another").addEventListener("click", revealFortune);
  byId("fortune-share").addEventListener("click", shareFortune);
  document.querySelectorAll("[data-ttt-mode]").forEach((button) => button.addEventListener("click", () => chooseTttMode(button.dataset.tttMode)));
  byId("ttt-board").addEventListener("click", (event) => {
    const cell = event.target.closest("[data-ttt-cell]");
    if (cell) playTttMove(Number(cell.dataset.tttCell));
  });
  byId("ttt-difficulty").addEventListener("change", (event) => {
    tttDifficulty = event.target.value;
    startNewTttGame(`Difficulty set to ${tttDifficulty}. Your turn.`);
  });
  byId("ttt-change-mode").addEventListener("click", changeTttMode);
  byId("ttt-sound-toggle").addEventListener("click", toggleTttSound);
  byId("ttt-new-game").addEventListener("click", () => startNewTttGame());
  byId("ttt-play-again").addEventListener("click", () => startNewTttGame());
  byId("details-toggle").addEventListener("click", () => {
    const panel = byId("details-panel");
    panel.hidden = !panel.hidden;
    const expanded = !panel.hidden;
    byId("details-toggle").setAttribute("aria-expanded", String(expanded));
    byId("details-toggle").innerHTML = `VIEW ORDER DETAILS <span aria-hidden="true">${expanded ? "−" : "＋"}</span>`;
  });
  document.querySelectorAll("[data-scroll-menu]").forEach((button) => button.addEventListener("click", () => document.getElementById("menu").scrollIntoView({ behavior: "smooth" })));
  document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const nav = document.querySelector(".main-nav");
    const open = nav.classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
    event.currentTarget.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!byId("checkout-layer").hidden) closeCheckout();
      else if (cartDrawer.classList.contains("open")) closeDrawer();
    }
  });

  for (let table = 1; table <= 10; table += 1) {
    const option = document.createElement("option");
    option.value = String(table);
    option.textContent = `Table ${String(table).padStart(2, "0")}`;
    byId("table-select").append(option);
  }

  renderFilters();
  renderProducts();
  renderCart();
  bindImageFallback(document.querySelector(".hero-image"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }
  const scrollFilm = byId("scroll-film");
  if ("IntersectionObserver" in window) {
    const filmObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrollFilm.play().catch((error) => console.warn("Scroll video playback could not start.", error));
        } else {
          scrollFilm.pause();
        }
      });
    }, { threshold: 0.3 });
    filmObserver.observe(scrollFilm);
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const heroImage = document.querySelector(".hero-image");
    const hero = document.querySelector(".hero");
    let parallaxFrame = 0;
    window.addEventListener("scroll", () => {
      if (parallaxFrame) window.cancelAnimationFrame(parallaxFrame);
      parallaxFrame = window.requestAnimationFrame(() => {
        heroImage.style.transform = `translateY(${Math.min(window.scrollY, hero.offsetHeight) * 0.07}px) scale(1.04)`;
        parallaxFrame = 0;
      });
    }, { passive: true });
  }
})();
