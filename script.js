const PRODUCTS = [
  {
    id: "solara-chain",
    name: "Solara Chain",
    category: "Everyday chains",
    price: 2450,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    alt: "Fine gold chain necklace in warm natural light",
    badge: "BESTSELLER"
  },
  {
    id: "little-luna",
    name: "Little Luna",
    category: "Pendants",
    price: 2850,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    alt: "Delicate pendant necklace with a polished gold finish",
    badge: "A LITTLE FAVOURITE"
  },
  {
    id: "pearl-daydream",
    name: "Pearl Daydream",
    category: "Pearls",
    price: 3200,
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=85",
    alt: "Elegant pearl necklace on a soft neutral background",
    badge: ""
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    category: "Statement",
    price: 3750,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    alt: "Layered gold necklaces worn in soft natural light",
    badge: "MADE TO SHINE"
  },
  {
    id: "everyday-glow",
    name: "Everyday Glow",
    category: "Everyday chains",
    price: 2150,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    alt: "Delicate gold chain necklaces styled in warm light",
    badge: ""
  },
  {
    id: "moonstone-moment",
    name: "Moonstone Moment",
    category: "Pendants",
    price: 2950,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    alt: "Gold necklaces with a blue pendant and crescent charm",
    badge: "NEW"
  },
  {
    id: "pearl-in-bloom",
    name: "Pearl in Bloom",
    category: "Pearls",
    price: 3450,
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=85",
    alt: "Pearl pendant necklace worn in soft natural light",
    badge: ""
  },
  {
    id: "modern-heirloom",
    name: "Modern Heirloom",
    category: "Statement",
    price: 4200,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
    alt: "Layered gold necklaces styled for an everyday look",
    badge: ""
  }
];

const CART_STORAGE_KEY = "ma-jewellery-cart";

function formatPrice(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
}

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) return [];
    return savedCart.filter((item) =>
      item &&
      typeof item.id === "string" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      PRODUCTS.some((product) => product.id === item.id)
    );
  } catch (error) {
    console.error("Could not read the saved jewellery cart.", error);
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the jewellery cart.", error);
  }
  updateCartCount();
}

function cartQuantity() {
  return cart.reduce((quantity, item) => quantity + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((total, item) => {
    const product = PRODUCTS.find((entry) => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function updateCartCount() {
  const quantity = cartQuantity();
  document.querySelectorAll(".cart-count").forEach((count) => {
    count.textContent = String(quantity);
    count.setAttribute("aria-label", `${quantity} ${quantity === 1 ? "item" : "items"}`);
  });
}

function productCard(product) {
  const badge = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        ${badge}
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p class="product-category">${product.category}</p></div>
        <span class="product-price">${formatPrice(product.price)}</span>
      </div>
      <button class="add-button" type="button" data-add-to-cart="${product.id}" aria-label="Add ${product.name} to bag">
        Add to bag <span aria-hidden="true">+</span>
      </button>
    </article>`;
}

function renderProducts(target, products) {
  target.innerHTML = products.map(productCard).join("");
}

function addToCart(productId, button) {
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) existingItem.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  if (button) {
    const originalText = button.firstChild.textContent;
    button.firstChild.textContent = "Added to bag ";
    window.setTimeout(() => {
      if (button.isConnected) button.firstChild.textContent = originalText;
    }, 1200);
  }
}

function initializeProductPage() {
  const productList = document.querySelector("[data-product-list]");
  const featuredList = document.querySelector("[data-featured-products]");
  if (featuredList) renderProducts(featuredList, PRODUCTS.slice(0, 4));
  if (!productList) return;

  const searchInput = document.querySelector("[data-product-search]");
  const categoryFilter = document.querySelector("[data-category-filter]");
  const count = document.querySelector("[data-product-count]");
  const emptyResults = document.querySelector("[data-empty-results]");

  function filterProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const category = categoryFilter.value;
    const filtered = PRODUCTS.filter((product) => {
      const matchesSearch = `${product.name} ${product.category}`.toLocaleLowerCase().includes(query);
      return matchesSearch && (category === "all" || product.category === category);
    });
    renderProducts(productList, filtered);
    count.textContent = String(filtered.length);
    emptyResults.hidden = filtered.length > 0;
  }

  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
  filterProducts();
}

function renderCart() {
  const cartList = document.querySelector("[data-cart-list]");
  if (!cartList) return;

  const isEmpty = cart.length === 0;
  document.querySelector("[data-cart-empty]").hidden = !isEmpty;
  cartList.hidden = isEmpty;
  document.querySelector("[data-cart-heading-count]").textContent = isEmpty ? "" : `(${cartQuantity()})`;

  cartList.innerHTML = cart.map((item) => {
    const product = PRODUCTS.find((entry) => entry.id === item.id);
    if (!product) return "";
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.alt}">
        <div>
          <h2>${product.name}</h2>
          <p class="cart-item-category">${product.category}</p>
          <span class="cart-item-price">${formatPrice(product.price)}</span>
        </div>
        <div class="cart-item-end">
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button type="button" data-quantity-change="-1" data-product-id="${product.id}" aria-label="Remove one ${product.name}">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity-change="1" data-product-id="${product.id}" aria-label="Add one ${product.name}">+</button>
          </div>
          <button class="remove-button" type="button" data-remove-item="${product.id}">Remove</button>
        </div>
      </article>`;
  }).join("");

  const total = formatPrice(cartTotal());
  document.querySelector("[data-cart-subtotal]").textContent = total;
  document.querySelector("[data-cart-total]").textContent = total;
  document.querySelector("[data-order-submit]").disabled = isEmpty;
}

function updateCartItem(productId, change) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}

function initializeOrderForm() {
  const form = document.querySelector("[data-order-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.querySelector("[data-form-error]");
    error.hidden = true;
    if (cart.length === 0) {
      error.textContent = "Your bag is empty. Add a necklace before placing an order.";
      error.hidden = false;
      return;
    }
    if (!form.reportValidity()) return;

    const customer = new FormData(form);
    const orderLines = cart.map((item) => {
      const product = PRODUCTS.find((entry) => entry.id === item.id);
      return `${product.name} x ${item.quantity} — ${formatPrice(product.price * item.quantity)}`;
    });
    const message = [
      "Hello M.A. Jewellery! I'd like to place an order:",
      "",
      ...orderLines,
      "",
      `Total: ${formatPrice(cartTotal())}`,
      "",
      `Name: ${customer.get("name")}`,
      `Phone: ${customer.get("phone")}`,
      `Delivery address: ${customer.get("address")}`
    ].join("\n");
    const whatsappUrl = `https://wa.me/923001234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

function initializeMenu() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (!menuButton || !navigation) return;
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initializeMenu();
  initializeProductPage();
  renderCart();
  initializeOrderForm();
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) addToCart(addButton.dataset.addToCart, addButton);

    const quantityButton = event.target.closest("[data-quantity-change]");
    if (quantityButton) updateCartItem(quantityButton.dataset.productId, Number(quantityButton.dataset.quantityChange));

    const removeButton = event.target.closest("[data-remove-item]");
    if (removeButton) {
      cart = cart.filter((item) => item.id !== removeButton.dataset.removeItem);
      saveCart();
      renderCart();
    }
  });
});
