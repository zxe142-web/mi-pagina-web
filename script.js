// LAVISH — catálogo, menú, vista de prendas y bolsa de compra
const PRODUCTS = [
  {
    "id": "camisetas-01",
    "category": "camisetas",
    "name": "Camiseta LAVISH 01",
    "image": "imagenes/camisetas/camiseta-01.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-02",
    "category": "camisetas",
    "name": "Camiseta LAVISH 02",
    "image": "imagenes/camisetas/camiseta-02.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-03",
    "category": "camisetas",
    "name": "Camiseta LAVISH 03",
    "image": "imagenes/camisetas/camiseta-03.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-04",
    "category": "camisetas",
    "name": "Camiseta LAVISH 04",
    "image": "imagenes/camisetas/camiseta-04.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-05",
    "category": "camisetas",
    "name": "Camiseta LAVISH 05",
    "image": "imagenes/camisetas/camiseta-05.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-06",
    "category": "camisetas",
    "name": "Camiseta LAVISH 06",
    "image": "imagenes/camisetas/camiseta-06.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-07",
    "category": "camisetas",
    "name": "Camiseta LAVISH 07",
    "image": "imagenes/camisetas/camiseta-07.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "camisetas-08",
    "category": "camisetas",
    "name": "Camiseta LAVISH 08",
    "image": "imagenes/camisetas/camiseta-08.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "buzos-01",
    "category": "buzos",
    "name": "Buzo LAVISH 01",
    "image": "imagenes/buzos/buzo-01.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "buzos-02",
    "category": "buzos",
    "name": "Buzo LAVISH 02",
    "image": "imagenes/buzos/buzo-02.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "buzos-03",
    "category": "buzos",
    "name": "Buzo LAVISH 03",
    "image": "imagenes/buzos/buzo-03.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "buzos-04",
    "category": "buzos",
    "name": "Buzo LAVISH 04",
    "image": "imagenes/buzos/buzo-04.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "buzos-05",
    "category": "buzos",
    "name": "Buzo LAVISH 05",
    "image": "imagenes/buzos/buzo-05.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "buzos-06",
    "category": "buzos",
    "name": "Buzo LAVISH 06",
    "image": "imagenes/buzos/buzo-06.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "boxers-01",
    "category": "boxers",
    "name": "Boxer LAVISH 01",
    "image": "imagenes/boxers/boxer-01.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "boxers-02",
    "category": "boxers",
    "name": "Boxer LAVISH 02",
    "image": "imagenes/boxers/boxer-02.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "boxers-03",
    "category": "boxers",
    "name": "Boxer LAVISH 03",
    "image": "imagenes/boxers/boxer-03.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "boxers-04",
    "category": "boxers",
    "name": "Boxer LAVISH 04",
    "image": "imagenes/boxers/boxer-04.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-01",
    "category": "gorras",
    "name": "Gorra LAVISH 01",
    "image": "imagenes/gorras/gorra-01.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-02",
    "category": "gorras",
    "name": "Gorra LAVISH 02",
    "image": "imagenes/gorras/gorra-02.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-03",
    "category": "gorras",
    "name": "Gorra LAVISH 03",
    "image": "imagenes/gorras/gorra-03.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-04",
    "category": "gorras",
    "name": "Gorra LAVISH 04",
    "image": "imagenes/gorras/gorra-04.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-05",
    "category": "gorras",
    "name": "Gorra LAVISH 05",
    "image": "imagenes/gorras/gorra-05.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-06",
    "category": "gorras",
    "name": "Gorra LAVISH 06",
    "image": "imagenes/gorras/gorra-06.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-07",
    "category": "gorras",
    "name": "Gorra LAVISH 07",
    "image": "imagenes/gorras/gorra-07.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  },
  {
    "id": "gorras-08",
    "category": "gorras",
    "name": "Gorra LAVISH 08",
    "image": "imagenes/gorras/gorra-08.webp",
    "price": null,
    "description": "Diseño urbano para destacar con personalidad."
  }
];

// IMPORTANTE: reemplaza este número por tu WhatsApp con indicativo de país.
// Colombia: 57 + número, sin +, espacios ni guiones. Ejemplo de formato: 573001234567
const WHATSAPP_NUMBER = "573017387365";

const $ = (selector) => document.querySelector(selector);
const money = (value) => value == null ? "Consultar precio" : new Intl.NumberFormat("es-CO", {style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);
let selectedProduct = null;
let cart = JSON.parse(localStorage.getItem("lavish-cart") || "[]");

function renderCatalog() {
  const groups = ["camisetas","buzos","boxers","gorras"];
  groups.forEach(category => {
    const gallery = document.getElementById(`gallery-${category}`);
    if (!gallery) return;
    PRODUCTS.filter(p => p.category === category).forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-photo">
          <span class="product-tag">LAVISH / 2026</span>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-meta">
          <h4>${product.name}</h4>
          <p>ESTILO URBANO · PRECIO A CONSULTAR</p>
          <button class="product-open" type="button">VER PRENDA ↗</button>
        </div>`;
      card.querySelector("button").addEventListener("click", () => openProduct(product));
      card.querySelector(".product-photo").addEventListener("click", () => openProduct(product));
      gallery.appendChild(card);
    });
  });
}

function openProduct(product) {
  selectedProduct = product;
  $("#modalImage").src = product.image;
  $("#modalImage").alt = product.name;
  $("#modalName").textContent = product.name;
  $("#modalDescription").textContent = product.description;
  $("#sizeSelect").value = "";
  $("#productModal").classList.add("open");
  $("#productModal").setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeProduct() {
  $("#productModal").classList.remove("open");
  $("#productModal").setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
function saveCart() {
  localStorage.setItem("lavish-cart", JSON.stringify(cart));
  renderCart();
}
function addToCart() {
  if (!selectedProduct) return;
  const size = $("#sizeSelect").value;
  if (!size) { showToast("Selecciona una talla para continuar."); return; }
  const existing = cart.find(item => item.id === selectedProduct.id && item.size === size);
  if (existing) existing.quantity += 1;
  else cart.push({id:selectedProduct.id, name:selectedProduct.name, image:selectedProduct.image, size, quantity:1});
  saveCart();
  closeProduct();
  showToast("Prenda agregada a tu bolsa.");
}
function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  $("#cartCount").textContent = count;
  $("#cartHeadingCount").textContent = `(${count})`;
  const container = $("#cartItems");
  if (!cart.length) {
    container.innerHTML = '<p class="empty-cart">Tu bolsa está vacía.<br>Encuentra algo que hable de ti.</p>';
    return;
  }
  container.innerHTML = "";
  cart.forEach((item,index) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `<img src="${item.image}" alt="">
      <div><h4>${item.name}</h4><p>Talla: ${item.size} · Cantidad: ${item.quantity}</p></div>
      <button class="remove-item" aria-label="Quitar producto" title="Quitar">×</button>`;
    row.querySelector("button").addEventListener("click", () => {
      cart.splice(index,1); saveCart();
    });
    container.appendChild(row);
  });
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}
function openMenu() {
  $("#sidebar").classList.add("open");
  $("#scrim").classList.add("open");
  $("#menuBtn").setAttribute("aria-expanded","true");
}
function openCart() {
  $("#cartPanel").classList.add("open");
  $("#scrim").classList.add("open");
  $("#cartPanel").setAttribute("aria-hidden","false");
}
function closePanels() {
  $("#sidebar").classList.remove("open");
  $("#cartPanel").classList.remove("open");
  $("#scrim").classList.remove("open");
  $("#menuBtn").setAttribute("aria-expanded","false");
  $("#cartPanel").setAttribute("aria-hidden","true");
}
function sendWhatsAppOrder() {
  if (!cart.length) { showToast("Tu bolsa está vacía."); return; }
  const lines = cart.map(item => `• ${item.name} | Talla ${item.size} | Cantidad ${item.quantity}`).join("\\n");
  const message = `Hola, LAVISH. Quiero consultar disponibilidad y precio de este pedido:\\n\\n${lines}\\n\\n¿Me pueden ayudar?`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  renderCart();
  $("#year").textContent = new Date().getFullYear();
  $("#menuBtn").addEventListener("click", openMenu);
  $("#closeMenu").addEventListener("click", closePanels);
  $("#cartBtn").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closePanels);
  $("#scrim").addEventListener("click", closePanels);
  $("#modalClose").addEventListener("click", closeProduct);
  $("#productModal").addEventListener("click", e => { if (e.target === $("#productModal")) closeProduct(); });
  $("#addToCart").addEventListener("click", addToCart);
  $("#whatsappOrder").addEventListener("click", sendWhatsAppOrder);
  document.querySelectorAll(".side-menu a").forEach(link => link.addEventListener("click", closePanels));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closePanels(); closeProduct(); } });
});
