// Base de datos curada de diamantes (100% autocontenida, sin APIs externas)
const DIAMONDS = [
  {
    id: "WEB-101",
    name: "Solitario Imperial D-IF",
    shape: "Redondo Brillante",
    carat: 2.05,
    color: "D",
    clarity: "IF (Internally Flawless)",
    cut: "Ideal / Triple Excelente",
    polish: "Excelente",
    symmetry: "Excelente",
    fluorescence: "Ninguna",
    measurements: "8.14 × 8.18 × 5.01 mm",
    tablePct: "57.0%",
    depthPct: "61.4%",
    lab: "GIA",
    certNumber: "GIA-2489104721",
    origin: "Botsuana (Certificado Ético)",
    price: 38500,
    tint: "#f8fafc",
    accent: "#bae6fd",
    description: "Ejemplar de colección con pureza interna absoluta y grado de color D. Su tallado Triple Excelente maximiza el fuego y el centelleo bajo cualquier fuente de luz."
  },
  {
    id: "WEB-102",
    name: "Soberano Esmeralda",
    shape: "Esmeralda",
    carat: 3.12,
    color: "E",
    clarity: "VVS1",
    cut: "Excelente",
    polish: "Excelente",
    symmetry: "Excelente",
    fluorescence: "Ninguna",
    measurements: "9.85 × 6.92 × 4.54 mm",
    tablePct: "64.0%",
    depthPct: "65.6%",
    lab: "GIA",
    certNumber: "GIA-6412098433",
    origin: "Canadá (Ekati)",
    price: 54900,
    tint: "#f1f5f9",
    accent: "#e2e8f0",
    description: "Tallado escalonado de arquitectura impecable que crea el clásico efecto 'salón de espejos'. Transparencia cristalina con proporciones áureas."
  },
  {
    id: "WEB-103",
    name: "Aurum Soleil Fancy Yellow",
    shape: "Cojín",
    carat: 2.54,
    color: "Fancy Yellow",
    clarity: "VS1",
    cut: "Excelente",
    polish: "Excelente",
    symmetry: "Muy Bueno",
    fluorescence: "Débil",
    measurements: "7.88 × 7.52 × 5.12 mm",
    tablePct: "61.0%",
    depthPct: "68.1%",
    lab: "GIA",
    certNumber: "GIA-5291048812",
    origin: "Sudáfrica (Cullinan)",
    price: 46200,
    tint: "#fef08a",
    accent: "#eab308",
    description: "Diamante natural de color Fancy Intense Yellow con saturación solar homogénea y facetas brillantes modificadas de extraordinaria calidez."
  },
  {
    id: "WEB-104",
    name: "Étoile Ovalada",
    shape: "Oval",
    carat: 1.80,
    color: "F",
    clarity: "VVS2",
    cut: "Excelente",
    polish: "Excelente",
    symmetry: "Excelente",
    fluorescence: "Ninguna",
    measurements: "9.42 × 6.58 × 4.08 mm",
    tablePct: "59.0%",
    depthPct: "62.0%",
    lab: "IGI",
    certNumber: "IGI-LG619402815",
    origin: "Botsuana (Jwaneng)",
    price: 21400,
    tint: "#f8fafc",
    accent: "#cbd5e1",
    description: "Silueta alargada elegante sin efecto pajarita visible. Ideal para monturas solitario minimalistas o halo de alta joyería."
  },
  {
    id: "WEB-105",
    name: "Lágrima de la Corona",
    shape: "Pera",
    carat: 2.30,
    color: "D",
    clarity: "VVS1",
    cut: "Excelente",
    polish: "Excelente",
    symmetry: "Excelente",
    fluorescence: "Ninguna",
    measurements: "11.35 × 7.15 × 4.41 mm",
    tablePct: "58.0%",
    depthPct: "61.7%",
    lab: "GIA",
    certNumber: "GIA-7401928374",
    origin: "Namibia (Costa Atlántica)",
    price: 36800,
    tint: "#ffffff",
    accent: "#7dd3fc",
    description: "Corte Pera perfectamente simétrico con punta definida y hombros redondeados. Dispersión luminosa excepcional en toda su longitud."
  },
  {
    id: "WEB-106",
    name: "Reina Princesa",
    shape: "Princesa",
    carat: 1.52,
    color: "G",
    clarity: "VS1",
    cut: "Ideal",
    polish: "Excelente",
    symmetry: "Excelente",
    fluorescence: "Ninguna",
    measurements: "6.45 × 6.42 × 4.55 mm",
    tablePct: "68.0%",
    depthPct: "70.9%",
    lab: "GIA",
    certNumber: "GIA-1194827365",
    origin: "Canadá (Diavik)",
    price: 14900,
    tint: "#f8fafc",
    accent: "#e2e8f0",
    description: "Geometría cuadrada contemporánea con esquinas biseladas de alta resistencia y brillo explosivo en cada vértice."
  }
];

let selectedCart = [];

// Generador de ilustraciones vectoriales facetadas según corte
function getDiamondSVG(shape, tint = "#f8fafc", accent = "#bae6fd") {
  switch (shape) {
    case "Esmeralda":
      return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g-${shape}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="45%" stop-color="${tint}"/>
              <stop offset="100%" stop-color="${accent}"/>
            </linearGradient>
          </defs>
          <polygon points="62,20 138,20 165,48 165,152 138,180 62,180 35,152 35,48" fill="url(#g-${shape})" stroke="#d4af37" stroke-width="2"/>
          <polygon points="72,36 128,36 148,56 148,144 128,164 72,164 52,144 52,56" fill="none" stroke="rgba(15,23,42,0.35)" stroke-width="1.5"/>
          <polygon points="82,52 118,52 132,66 132,134 118,148 82,148 68,134 68,66" fill="rgba(255,255,255,0.45)" stroke="rgba(15,23,42,0.45)" stroke-width="1.5"/>
          <line x1="62" y1="20" x2="82" y2="52" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="138" y1="20" x2="118" y2="52" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="165" y1="48" x2="132" y2="66" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="165" y1="152" x2="132" y2="134" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="138" y1="180" x2="118" y2="148" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="62" y1="180" x2="82" y2="148" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="35" y1="152" x2="68" y2="134" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
          <line x1="35" y1="48" x2="68" y2="66" stroke="rgba(15,23,42,0.35)" stroke-width="1.2"/>
        </svg>`;
    case "Princesa":
    case "Cojín":
      const radius = shape === "Cojín" ? "26" : "4";
      return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g-${shape}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="50%" stop-color="${tint}"/>
              <stop offset="100%" stop-color="${accent}"/>
            </linearGradient>
          </defs>
          <rect x="30" y="30" width="140" height="140" rx="${radius}" fill="url(#g-${shape})" stroke="#d4af37" stroke-width="2"/>
          <rect x="56" y="56" width="88" height="88" rx="${shape === 'Cojín' ? 14 : 2}" fill="rgba(255,255,255,0.4)" stroke="rgba(15,23,42,0.4)" stroke-width="1.5"/>
          <line x1="30" y1="30" x2="170" y2="170" stroke="rgba(15,23,42,0.3)" stroke-width="1.3"/>
          <line x1="170" y1="30" x2="30" y2="170" stroke="rgba(15,23,42,0.3)" stroke-width="1.3"/>
          <line x1="100" y1="30" x2="100" y2="170" stroke="rgba(15,23,42,0.25)" stroke-width="1.2"/>
          <line x1="30" y1="100" x2="170" y2="100" stroke="rgba(15,23,42,0.25)" stroke-width="1.2"/>
        </svg>`;
    case "Pera":
      return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g-${shape}" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="50%" stop-color="${tint}"/>
              <stop offset="100%" stop-color="${accent}"/>
            </linearGradient>
          </defs>
          <path d="M100 18 C135 68, 162 102, 162 132 A62 62 0 1 1 38 132 C38 102, 65 68, 100 18 Z" fill="url(#g-${shape})" stroke="#d4af37" stroke-width="2"/>
          <path d="M100 45 C124 80, 140 105, 140 128 A40 40 0 1 1 60 128 C60 105, 76 80, 100 45 Z" fill="rgba(255,255,255,0.4)" stroke="rgba(15,23,42,0.4)" stroke-width="1.4"/>
          <line x1="100" y1="18" x2="100" y2="194" stroke="rgba(15,23,42,0.3)" stroke-width="1.2"/>
          <line x1="38" y1="132" x2="162" y2="132" stroke="rgba(15,23,42,0.3)" stroke-width="1.2"/>
        </svg>`;
    case "Oval":
      return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g-${shape}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="50%" stop-color="${tint}"/>
              <stop offset="100%" stop-color="${accent}"/>
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="100" rx="58" ry="82" fill="url(#g-${shape})" stroke="#d4af37" stroke-width="2"/>
          <ellipse cx="100" cy="100" rx="34" ry="52" fill="rgba(255,255,255,0.45)" stroke="rgba(15,23,42,0.4)" stroke-width="1.4"/>
          <line x1="100" y1="18" x2="100" y2="182" stroke="rgba(15,23,42,0.3)" stroke-width="1.2"/>
          <line x1="42" y1="100" x2="158" y2="100" stroke="rgba(15,23,42,0.3)" stroke-width="1.2"/>
          <line x1="58" y1="42" x2="142" y2="158" stroke="rgba(15,23,42,0.28)" stroke-width="1.2"/>
          <line x1="142" y1="42" x2="58" y2="158" stroke="rgba(15,23,42,0.28)" stroke-width="1.2"/>
        </svg>`;
    default: // Redondo Brillante
      return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="g-round" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stop-color="#ffffff"/>
              <stop offset="55%" stop-color="${tint}"/>
              <stop offset="100%" stop-color="${accent}"/>
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="url(#g-round)" stroke="#d4af37" stroke-width="2"/>
          <polygon points="100,48 137,63 152,100 137,137 100,152 63,137 48,100 63,63" fill="rgba(255,255,255,0.48)" stroke="rgba(15,23,42,0.45)" stroke-width="1.5"/>
          <line x1="100" y1="20" x2="100" y2="48" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="156" y1="44" x2="137" y2="63" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="180" y1="100" x2="152" y2="100" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="156" y1="156" x2="137" y2="137" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="100" y1="180" x2="100" y2="152" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="44" y1="156" x2="63" y2="137" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="20" y1="100" x2="48" y2="100" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
          <line x1="44" y1="44" x2="63" y2="63" stroke="rgba(15,23,42,0.4)" stroke-width="1.3"/>
        </svg>`;
  }
}

function formatPrice(amount) {
  return "$" + amount.toLocaleString("en-US") + " USD";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

// Renderizar tarjetas
function renderDiamonds() {
  const grid = document.getElementById("diamonds-grid");
  const shapeVal = document.getElementById("filter-shape").value;
  const colorVal = document.getElementById("filter-color").value;
  const sortVal = document.getElementById("filter-sort").value;

  let list = DIAMONDS.filter(d => {
    const matchShape = shapeVal === "ALL" || d.shape === shapeVal;
    const matchColor = colorVal === "ALL" || d.color === colorVal;
    return matchShape && matchColor;
  });

  if (sortVal === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sortVal === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sortVal === "carat-desc") list.sort((a, b) => b.carat - a.carat);

  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted); padding: 40px 0;">No hay diamantes con esa combinación exacta en la bóveda actual.</p>`;
    return;
  }

  grid.innerHTML = list.map(d => `
    <article class="diamond-card" data-id="${d.id}" tabindex="0" role="button" aria-label="Ver detalles de ${d.name}">
      <div class="card-visual">
        <span class="cert-pill">${d.lab} · ${d.carat.toFixed(2)} CT</span>
        ${getDiamondSVG(d.shape, d.tint, d.accent)}
      </div>
      <div class="card-body">
        <h3 class="card-title">${d.name}</h3>
        <p class="card-specs-mini">${d.shape} · Color ${d.color} · ${d.clarity.split(" ")[0]}</p>
        <div class="card-footer">
          <span class="card-price">${formatPrice(d.price)}</span>
          <span class="card-cta">Inspeccionar →</span>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".diamond-card").forEach(card => {
    card.addEventListener("click", () => openDiamondModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDiamondModal(card.dataset.id);
      }
    });
  });
}

// Abrir modal con ficha gemológica completa
function openDiamondModal(id) {
  const d = DIAMONDS.find(item => item.id === id);
  if (!d) return;

  const modal = document.getElementById("diamond-modal");
  const body = document.getElementById("modal-body");

  body.innerHTML = `
    <div class="modal-visual-pane">
      ${getDiamondSVG(d.shape, d.tint, d.accent)}
      <div class="modal-cert-box">
        <span>Certificado Oficial ${d.lab}</span>
        <strong>${d.certNumber}</strong>
      </div>
    </div>
    <div class="modal-details-pane">
      <span class="modal-sku">REF. ${d.id} · ${d.origin}</span>
      <h2 id="modal-title" class="modal-title">${d.name}</h2>
      <div class="modal-price">${formatPrice(d.price)}</div>
      <p class="modal-desc">${d.description}</p>

      <div class="specs-table">
        <div class="spec-item">
          <span class="spec-label">Peso en Quilates</span>
          <span class="spec-value">${d.carat.toFixed(2)} ct</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Corte / Forma</span>
          <span class="spec-value">${d.shape} (${d.cut})</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Grado de Color</span>
          <span class="spec-value">${d.color}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Claridad / Pureza</span>
          <span class="spec-value">${d.clarity}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Pulido y Simetría</span>
          <span class="spec-value">${d.polish} / ${d.symmetry}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Fluorescencia</span>
          <span class="spec-value">${d.fluorescence}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Dimensiones Exactas</span>
          <span class="spec-value">${d.measurements}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Tabla / Profundidad</span>
          <span class="spec-value">${d.tablePct} / ${d.depthPct}</span>
        </div>
      </div>

      <div class="modal-actions">
        <button class="btn-gold" id="modal-add-btn">Añadir a Selección Privada</button>
        <button class="btn-outline" id="modal-reserve-btn">Reservar Cita con Gemólogo</button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");

  document.getElementById("modal-add-btn").addEventListener("click", () => {
    addToCart(d.id);
    closeDiamondModal();
  });

  document.getElementById("modal-reserve-btn").addEventListener("click", () => {
    showToast(`Solicitud registrada para inspección privada de ${d.name} (${d.certNumber}).`);
  });
}

function closeDiamondModal() {
  document.getElementById("diamond-modal").classList.add("hidden");
}

// Gestión de Selección / Carrito
function addToCart(id) {
  if (selectedCart.some(item => item.id === id)) {
    showToast("Esta pieza única ya se encuentra en tu selección.");
    return;
  }
  const diamond = DIAMONDS.find(d => d.id === id);
  if (diamond) {
    selectedCart.push(diamond);
    updateCartUI();
    showToast(`${diamond.name} añadido a tu selección.`);
  }
}

function removeFromCart(id) {
  selectedCart = selectedCart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById("cart-count").textContent = selectedCart.length;
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  if (selectedCart.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); text-align:center; margin-top: 40px;">Tu selección privada está vacía.</p>`;
    totalEl.textContent = "$0 USD";
    return;
  }

  container.innerHTML = selectedCart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.carat.toFixed(2)} ct · ${item.shape} · ${formatPrice(item.price)}</p>
      </div>
      <button class="remove-btn" data-remove="${item.id}">Quitar</button>
    </div>
  `).join("");

  const total = selectedCart.reduce((acc, item) => acc + item.price, 0);
  totalEl.textContent = formatPrice(total);

  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(btn.dataset.remove));
  });
}

// Eventos globales
document.addEventListener("DOMContentLoaded", () => {
  renderDiamonds();
  updateCartUI();

  ["filter-shape", "filter-color", "filter-sort"].forEach(id => {
    document.getElementById(id).addEventListener("change", renderDiamonds);
  });

  document.getElementById("close-modal-btn").addEventListener("click", closeDiamondModal);
  document.getElementById("diamond-modal").addEventListener("click", (e) => {
    if (e.target.id === "diamond-modal") closeDiamondModal();
  });

  document.getElementById("open-cart-btn").addEventListener("click", () => {
    document.getElementById("cart-drawer").classList.remove("hidden");
  });

  document.getElementById("close-cart-btn").addEventListener("click", () => {
    document.getElementById("cart-drawer").classList.add("hidden");
  });

  document.getElementById("cart-drawer").addEventListener("click", (e) => {
    if (e.target.id === "cart-drawer") {
      document.getElementById("cart-drawer").classList.add("hidden");
    }
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (selectedCart.length === 0) {
      showToast("Añade al menos un diamante antes de solicitar adquisición.");
      return;
    }
    showToast("Orden privada enviada. Un asesor gemológico te contactará en breve.");
    selectedCart = [];
    updateCartUI();
    document.getElementById("cart-drawer").classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDiamondModal();
      document.getElementById("cart-drawer").classList.add("hidden");
    }
  });
});
