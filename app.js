// ── Data ─────────────────────────────────────────────────────────────────────
const productA = {
  id: "a",
  name: "Samsung Galaxy S24 Ultra",
  short: "Galaxy S24 Ultra",
  price: 109999,
  original: 134999,
  discount: 19,
  rating: 4.5,
  ratingCount: "12,847",
  image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=300&fit=crop&auto=format",
  delivery: "Free delivery by Tomorrow",
  warranty: "1 Year Manufacturer Warranty",
  bank: "₹5,000 off on SBI Credit Card",
  color: "Titanium Black",
  storage: "12GB RAM | 256GB",
  inStock: true,
  specs: {
    display: "6.8\" QHD+ Dynamic AMOLED 2X, 120Hz",
    processor: "Snapdragon 8 Gen 3",
    ram: "12GB LPDDR5X",
    storage: "256GB UFS 3.1",
    battery: "5000mAh",
    camera: "200MP + 12MP + 10MP + 10MP",
    charging: "45W Fast Charging",
    weight: "232g",
    connectivity: "5G, Wi-Fi 7, Bluetooth 5.3",
    water: "IP68",
  },
  aiSpecs: {
    display: "Smoother scrolling, vibrant colors, excellent for gaming & media",
    processor: "Handles heavy gaming, multitasking & demanding apps with ease",
    ram: "Seamlessly switch between 15+ apps without slowdowns",
    storage: "Store ~60,000 photos or ~130 hours of HD video",
    battery: "Easily lasts a full day with heavy usage",
    camera: "Capture distant subjects clearly, great for zoom photography",
    charging: "0 to 50% in about 30 minutes",
    weight: "Slightly heavier — noticeable with one-hand use",
    connectivity: "Blazing-fast internet & latest Bluetooth devices",
    water: "Survive accidental drops in up to 1.5m water for 30 min",
  },
  love: ["Exceptional zoom camera", "S Pen productivity", "Bright display", "Long battery life"],
  mention: ["Slightly heavy", "Plastic-like S Pen slot", "Gets warm during gaming"],
  reviewConf: 94,
};

const productB = {
  id: "b",
  name: "Apple iPhone 15 Pro Max",
  short: "iPhone 15 Pro Max",
  price: 134900,
  original: 159900,
  discount: 16,
  rating: 4.6,
  ratingCount: "9,234",
  image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=300&fit=crop&auto=format",
  delivery: "Free delivery by Tomorrow",
  warranty: "1 Year Apple Warranty",
  bank: "₹6,000 off on HDFC Credit Card",
  color: "Natural Titanium",
  storage: "8GB RAM | 256GB",
  inStock: true,
  specs: {
    display: "6.7\" Super Retina XDR OLED, 120Hz ProMotion",
    processor: "Apple A17 Pro (3nm)",
    ram: "8GB",
    storage: "256GB NVMe",
    battery: "4422mAh",
    camera: "48MP + 12MP + 12MP",
    charging: "27W Fast Charging",
    weight: "221g",
    connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3",
    water: "IP68",
  },
  aiSpecs: {
    display: "True-to-life colors, great for photo editing & outdoor visibility",
    processor: "Best-in-class chip — fastest mobile processor available today",
    ram: "Optimized for iOS — handles all tasks buttery smooth",
    storage: "Ultra-fast storage speeds for instant app opens",
    battery: "Full-day battery, slightly less endurance than S24 Ultra",
    camera: "Cinematic video quality, best-in-class portrait mode",
    charging: "Slower than rivals — takes ~90 min for full charge",
    weight: "Comfortable and premium titanium feel",
    connectivity: "USB 3 speeds, great wireless range",
    water: "Same IP68 — equal water resistance protection",
  },
  love: ["Best video recording", "Premium titanium build", "iOS ecosystem", "Consistent performance"],
  mention: ["Slower charging speed", "Expensive accessories", "No charger in box"],
  reviewConf: 91,
};

const allProducts = [
  {
    id: "p1", name: "OnePlus 12 Pro", brand: "OnePlus", price: 64999, original: 74999,
    discount: 13, rating: 4.4, ratingCount: "8,241", category: "Mobiles",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=160&h=160&fit=crop&auto=format",
    tag: "SUPERB",
  },
  {
    id: "p2", name: "Google Pixel 8 Pro", brand: "Google", price: 84999, original: 106999,
    discount: 21, rating: 4.5, ratingCount: "5,109", category: "Mobiles",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=160&h=160&fit=crop&auto=format",
    tag: "TOP RATED",
  },
  {
    id: "p3", name: "Xiaomi 14 Ultra", brand: "Xiaomi", price: 99999, original: 114999,
    discount: 13, rating: 4.3, ratingCount: "3,872", category: "Mobiles",
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=160&h=160&fit=crop&auto=format",
    tag: "TRENDING",
  },
  {
    id: "p4", name: "Vivo X100 Pro", brand: "Vivo", price: 89999, original: 99999,
    discount: 10, rating: 4.2, ratingCount: "2,650", category: "Mobiles",
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=160&h=160&fit=crop&auto=format",
    tag: "NEW",
  },
  {
    id: "p5", name: "Motorola Edge 50 Ultra", brand: "Motorola", price: 59999, original: 69999,
    discount: 14, rating: 4.1, ratingCount: "1,988", category: "Mobiles",
    img: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=160&h=160&fit=crop&auto=format",
    tag: null,
  },
  {
    id: "p6", name: "Nothing Phone (2a)", brand: "Nothing", price: 23999, original: 27999,
    discount: 14, rating: 4.3, ratingCount: "11,432", category: "Mobiles",
    img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=160&h=160&fit=crop&auto=format",
    tag: "BESTSELLER",
  },
];

const trendingSearches = ["iPhone 16", "Samsung S25", "OnePlus 13", "Pixel 9 Pro", "Redmi Note 14"];

const categories = [
  { label: "All",     emoji: "🔍" },
  { label: "Mobiles", emoji: "📱" },
  { label: "Laptops", emoji: "💻" },
  { label: "Tablets", emoji: "📟" },
  { label: "Earbuds", emoji: "🎧" },
  { label: "Watches", emoji: "⌚" },
];

const aiResponses = {
  "Which is better for gaming?": {
    text: "Galaxy S24 Ultra edges ahead for gaming. Its Snapdragon 8 Gen 3 consistently outperforms in GPU benchmarks, and the 6.8\" QHD+ display at 120Hz gives a more immersive experience. However, the iPhone 15 Pro Max's A17 Pro chip is no slouch — the gap is smaller than specs suggest. S24 Ultra also gets warmer during extended sessions per verified reviews.",
    confidence: "Based on 3,200+ gaming-related verified reviews",
  },
  "Which camera is better at night?": {
    text: "iPhone 15 Pro Max leads in night photography. Apple's computational photography and sensor fusion produce less noise and more natural colors in low light. S24 Ultra's 200MP sensor captures more detail but can over-sharpen. For video in low light, iPhone is clearly superior per creator reviews.",
    confidence: "Based on 1,800+ camera-related verified reviews",
  },
  "Which battery lasts longer daily?": {
    text: "Galaxy S24 Ultra wins on battery endurance. With a 5000mAh cell vs iPhone's 4422mAh, it consistently lasts 1–2 hours longer in mixed usage. However, both comfortably last a full day. If battery anxiety is a concern, S24 Ultra is the safer bet.",
    confidence: "Based on 2,100+ battery-related verified reviews",
  },
  "Is the ₹25,000 price diff worth it?": {
    text: "It depends on your ecosystem. If you're already in Apple's ecosystem (Mac, iPad, AirPods), the iPhone 15 Pro Max integrates seamlessly and holds resale value better. If you're Android-first, S24 Ultra offers more hardware for less and the S Pen adds unique functionality. Neither is overpriced for what it delivers.",
    confidence: "Based on value analysis across 5,000+ verified reviews",
  },
};

const suggestions = [
  "Which is better for gaming?",
  "Which camera is better at night?",
  "Which battery lasts longer daily?",
  "Is the ₹25,000 price diff worth it?",
  "Which one heats less?",
  "Better for students?",
];

const specLabels = {
  display: "Display", processor: "Processor", ram: "RAM", storage: "Storage",
  battery: "Battery", camera: "Camera", charging: "Charging", weight: "Weight",
  connectivity: "Connectivity", water: "Water Resistance",
};

// ── State ─────────────────────────────────────────────────────────────────────
let activeScreen = 1;
let inTray = false;
let showTray = false;
let activeFilter = "Overall";
let expandedSection = "specs";
let activeCategory = "All";
let searchQuery = "";
let chatMessages = [
  { role: "ai", text: "Hi! I've analyzed thousands of verified reviews and specs for both phones. Ask me anything to help you decide.", confidence: "Flipkart Review Intelligence" },
];
let addedProductId = null;

// ── Helpers ───────────────────────────────────────────────────────────────────
function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function ratingBadgeHTML(rating) {
  const cls = rating >= 4 ? "green" : rating >= 3 ? "orange" : "red";
  return `<span class="rating-badge ${cls}">${rating} ⭐</span>`;
}

function starsHTML(rating, size = 10) {
  let html = '<span style="display:inline-flex;align-items:center;gap:1px">';
  for (let i = 1; i <= 5; i++) {
    const color = i <= Math.floor(rating) ? "#FF9F00" : "#E0E0E0";
    html += `<svg width="${size}" height="${size}" viewBox="0 0 10 10"><polygon points="5,1 6.2,3.8 9.5,3.8 7,5.8 7.9,9 5,7.2 2.1,9 3,5.8 0.5,3.8 3.8,3.8" fill="${color}"/></svg>`;
  }
  html += '</span>';
  return html;
}

function fkHeader(opts = {}) {
  // opts: { title, backNav }
  const searchPart = opts.title
    ? `<span class="fk-header-title">${opts.title}</span>`
    : `<div class="fk-header-search"><span class="fk-header-search-icon">🔍</span><span class="fk-header-search-placeholder">Search for products, brands and more</span></div>`;

  const backBtn = opts.backNav !== undefined
    ? `<button class="fk-header-back" data-nav="${opts.backNav}">←</button>`
    : '';

  return `<div class="fk-header">${backBtn}${searchPart}<span class="fk-header-cart">🛒</span><span class="fk-header-login" style="color:white;font-size:12px;font-weight:500;">Login</span></div>`;
}

// ── Navigation ────────────────────────────────────────────────────────────────
function navigate(screen) {
  // Hide old screen
  const oldEl = document.getElementById("screen-" + activeScreen);
  if (oldEl) oldEl.style.display = "none";

  activeScreen = screen;

  // Show new screen
  const el = document.getElementById("screen-" + screen);
  if (el) {
    el.style.display = "";
    if (screen === 4) {
      el.style.display = "flex";
      el.style.flexDirection = "column";
      el.style.height = "100%";
    }
  }

  // Update status bar
  const sb = document.getElementById("status-bar");
  if (sb) {
    if (screen === 1) sb.classList.add("blue-bar");
    else sb.classList.remove("blue-bar");
  }

  // Update bottom nav
  const nav = document.getElementById("bottom-nav");
  if (nav) {
    nav.style.display = screen === 6 ? "none" : "flex";
    nav.querySelectorAll(".nav-tab").forEach(tab => {
      const tabNav = parseInt(tab.getAttribute("data-nav"));
      tab.classList.toggle("active", tabNav === screen);
    });
  }

  // Scroll to top
  const scroll = document.getElementById("screen-scroll");
  if (scroll) scroll.scrollTop = 0;

  // Re-render the target screen
  renderScreen(screen);
}

function renderScreen(n) {
  switch(n) {
    case 1: renderScreen1(); break;
    case 2: renderScreen2(); break;
    case 3: renderScreen3(); break;
    case 4: renderScreen4(); break;
    case 5: renderScreen5(); break;
    case 6: renderScreen6(); break;
  }
}

// ── Screen 1: Product Detail ──────────────────────────────────────────────────
function renderScreen1() {
  const el = document.getElementById("screen-1");
  const compareStyle = inTray
    ? `border:2px solid var(--fk-green);color:var(--fk-green);background:var(--fk-green-light);`
    : `border:2px solid var(--fk-blue);color:var(--fk-blue);background:white;`;

  const trayHTML = showTray ? `
    <div class="compare-tray">
      <div style="padding:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <span style="font-size:12px;font-weight:700;color:white;letter-spacing:0.05em">COMPARING</span>
          <button data-action="close-tray" style="color:rgba(255,255,255,0.5);font-size:16px;background:none;border:none;cursor:pointer">✕</button>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <div style="flex:1;display:flex;align-items:center;gap:8px;border-radius:12px;padding:10px;background:rgba(255,255,255,0.1)">
            <img src="${productA.image}" alt="" style="width:36px;height:36px;object-fit:contain;border-radius:8px;background:white" />
            <div style="flex:1;min-width:0">
              <p style="font-size:10px;color:white;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${productA.short}</p>
              <p style="font-size:10px;margin-top:2px;color:var(--fk-yellow)">${formatPrice(productA.price)}</p>
            </div>
            <button data-action="remove-tray" style="color:rgba(255,255,255,0.5);font-size:12px;background:none;border:none;cursor:pointer">✕</button>
          </div>
          <button data-nav="6" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;border:2px dashed var(--fk-yellow);border-radius:12px;padding:12px;background:none;cursor:pointer">
            <span style="color:var(--fk-yellow);font-size:12px">+</span>
            <span style="font-size:10px;font-weight:600;color:var(--fk-yellow)">Add Product</span>
          </button>
        </div>
        <button data-nav="2" style="width:100%;margin-top:12px;padding:12px;border-radius:12px;background:var(--fk-yellow);color:var(--fk-dark);font-size:12px;font-weight:700;border:none;cursor:pointer">
          COMPARE NOW →
        </button>
      </div>
    </div>
  ` : '';

  el.innerHTML = `
    <div style="position:relative;display:flex;flex-direction:column;background:var(--fk-light)">
      ${fkHeader()}

      <!-- Product Image -->
      <div style="background:white;padding:16px 20px 24px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <span style="font-size:10px;padding:4px 10px;border-radius:999px;font-weight:700;color:white;background:var(--fk-orange);letter-spacing:0.05em">BESTSELLER</span>
          <div style="display:flex;gap:12px">
            <button style="font-size:18px;background:none;border:none;cursor:pointer">🔗</button>
            <button style="font-size:18px;background:none;border:none;cursor:pointer">🤍</button>
          </div>
        </div>
        <div style="display:flex;justify-content:center;padding:24px 0">
          <img src="${productA.image}" alt="${productA.name}" style="width:208px;height:208px;object-fit:contain" />
        </div>
        <div style="display:flex;justify-content:center;gap:6px;margin-top:8px">
          <div style="width:16px;height:6px;border-radius:3px;background:var(--fk-blue)"></div>
          <div style="width:6px;height:6px;border-radius:3px;background:var(--fk-border)"></div>
          <div style="width:6px;height:6px;border-radius:3px;background:var(--fk-border)"></div>
          <div style="width:6px;height:6px;border-radius:3px;background:var(--fk-border)"></div>
        </div>
      </div>

      <!-- Product Info -->
      <div style="background:white;margin-top:12px;padding:20px">
        <p style="font-size:12px;color:var(--fk-mid)">${productA.specs.display.split(",")[0]}</p>
        <h1 style="font-size:16px;font-weight:600;margin-top:6px;line-height:1.3;color:var(--fk-dark)">${productA.name}</h1>
        <p style="font-size:12px;margin-top:4px;color:var(--fk-mid)">${productA.color} · ${productA.storage}</p>
        <div style="display:flex;align-items:center;gap:8px;margin-top:12px">
          ${ratingBadgeHTML(productA.rating)}
          <span style="font-size:12px;color:var(--fk-mid)">${productA.ratingCount} ratings</span>
          <span style="color:var(--fk-mid)">›</span>
        </div>
        <div style="display:flex;align-items:baseline;gap:8px;margin-top:16px">
          <span style="font-size:24px;font-weight:700;color:var(--fk-dark)">${formatPrice(productA.price)}</span>
          <span style="font-size:14px;text-decoration:line-through;color:var(--fk-mid)">${formatPrice(productA.original)}</span>
          <span style="font-size:14px;font-weight:700;color:var(--fk-green)">${productA.discount}% off</span>
        </div>
        <p style="font-size:12px;font-weight:600;margin-top:8px;color:var(--fk-blue)">${productA.bank}</p>
      </div>

      <!-- Offers -->
      <div style="background:white;margin-top:12px;padding:20px">
        <p class="section-label">Available Offers</p>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div style="display:flex;align-items:flex-start;gap:12px">
            <span style="font-size:16px">🏦</span>
            <p style="font-size:12px;line-height:1.5;color:var(--fk-dark)">5% Cashback on Flipkart Axis Bank Card</p>
          </div>
          <div style="display:flex;align-items:flex-start;gap:12px">
            <span style="font-size:16px">💳</span>
            <p style="font-size:12px;line-height:1.5;color:var(--fk-dark)">No Cost EMI on select cards for 6 months</p>
          </div>
          <div style="display:flex;align-items:flex-start;gap:12px">
            <span style="font-size:16px">🔄</span>
            <p style="font-size:12px;line-height:1.5;color:var(--fk-dark)">Extra ₹3,000 off on exchange of old phone</p>
          </div>
        </div>
      </div>

      <!-- Delivery & Protection -->
      <div style="background:white;margin-top:12px;padding:20px">
        <p class="section-label">Delivery & Protection</p>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:16px">🚚</span>
            <span style="font-size:12px;font-weight:600;color:var(--fk-green)">${productA.delivery}</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:16px">🛡</span>
            <span style="font-size:12px;color:var(--fk-dark)">${productA.warranty}</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <span style="font-size:16px">🔁</span>
            <span style="font-size:12px;color:var(--fk-dark)">7 Day Replacement Policy</span>
          </div>
        </div>
      </div>

      <!-- Key Features -->
      <div style="background:white;margin-top:12px;padding:20px;margin-bottom:8px">
        <p class="section-label">Key Features</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${[
            { label: "Display",   val: '6.8" QHD+ 120Hz' },
            { label: "Camera",    val: "200MP Quad Camera" },
            { label: "Processor", val: "Snapdragon 8 Gen 3" },
            { label: "Battery",   val: "5000mAh · 45W" },
          ].map(f => `
            <div style="border-radius:12px;padding:12px;background:var(--fk-light)">
              <p style="font-size:10px;font-weight:500;color:var(--fk-mid)">${f.label}</p>
              <p style="font-size:12px;font-weight:700;margin-top:4px;color:var(--fk-dark)">${f.val}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Sticky Action Bar -->
      <div class="action-bar">
        <button data-action="compare-btn" style="flex:1;padding:12px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.2s;${compareStyle}">
          ${inTray ? "✓ Added" : "+ Compare"}
        </button>
        <button style="flex:1;padding:12px;border-radius:8px;font-size:12px;font-weight:700;color:white;background:var(--fk-orange);border:none;cursor:pointer">
          ADD TO CART
        </button>
        <button style="flex:1;padding:12px;border-radius:8px;font-size:12px;font-weight:700;color:white;background:var(--fk-blue);border:none;cursor:pointer">
          BUY NOW
        </button>
      </div>

      ${trayHTML}
    </div>
  `;
}

// ── Screen 2: AI Comparison ───────────────────────────────────────────────────
function renderScreen2() {
  const el = document.getElementById("screen-2");
  const filters = ["Overall", "Camera", "Battery", "Gaming", "Display", "Value"];
  const specKeys = Object.keys(productA.specs);

  const filterChips = filters.map(f => `
    <button class="filter-chip ${activeFilter === f ? "active" : ""}" data-filter="${f}">${f}</button>
  `).join("");

  const specRows = specKeys.map(key => {
    const same = productA.specs[key] === productB.specs[key];
    return `
      <div style="margin-bottom:20px">
        <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;color:var(--fk-mid)">${specLabels[key]}</p>
        <div style="display:flex;gap:8px">
          <div class="spec-row-a ${!same ? "diff" : ""}">${productA.specs[key]}</div>
          <div class="spec-row-b ${!same ? "diff" : ""}">${productB.specs[key]}</div>
        </div>
      </div>
    `;
  }).join("");

  const aiRows = specKeys.map(key => `
    <div style="margin-bottom:20px">
      <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;color:var(--fk-mid)">${specLabels[key]}</p>
      <div style="display:flex;gap:8px">
        <div class="ai-explain-a">
          <span class="ai-explain-title-a">S24 Ultra</span>
          ${productA.aiSpecs[key]}
        </div>
        <div class="ai-explain-b">
          <span class="ai-explain-title-b">iPhone 15 PM</span>
          ${productB.aiSpecs[key]}
        </div>
      </div>
    </div>
  `).join("");

  function accordionSection(id, title, bodyHTML) {
    const open = expandedSection === id;
    return `
      <div style="background:white;margin-top:12px">
        <button class="accordion-header" data-accordion="${id}">
          <span class="accordion-title">${title}</span>
          <span class="accordion-chevron ${open ? "open" : ""}">⌄</span>
        </button>
        ${open ? `<div class="accordion-body">${bodyHTML}</div>` : ""}
      </div>
    `;
  }

  const specsBody = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:20px;padding:10px 12px;border-radius:12px;background:var(--fk-blue-light)">
      <span style="font-size:12px">✨</span>
      <p style="font-size:10px;color:var(--fk-blue)">Differences are highlighted with a colour border</p>
    </div>
    ${specRows}
  `;

  const reviewsBody = `
    <div style="display:flex;gap:16px">
      ${[productA, productB].map((p, idx) => `
        <div style="flex:1">
          <p style="font-size:10px;font-weight:700;margin-bottom:8px;color:${idx === 0 ? "var(--fk-blue)" : "var(--fk-purple)"}">${p.short}</p>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:16px">
            <span style="font-size:12px;font-weight:700">${p.reviewConf}%</span>
            <div class="conf-bar-track">
              <div class="conf-bar-fill" style="width:${p.reviewConf}%;background:${idx === 0 ? "var(--fk-blue)" : "var(--fk-purple)"}"></div>
            </div>
          </div>
          <p style="font-size:10px;font-weight:700;margin-bottom:8px;color:var(--fk-green)">✓ Love</p>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px">
            ${p.love.map(item => `<p style="font-size:9px;line-height:1.5;color:var(--fk-dark)">${item}</p>`).join("")}
          </div>
          <p style="font-size:10px;font-weight:700;margin-bottom:8px;color:var(--fk-orange)">△ Mention</p>
          <div style="display:flex;flex-direction:column;gap:6px">
            ${p.mention.map(item => `<p style="font-size:9px;line-height:1.5;color:var(--fk-mid)">${item}</p>`).join("")}
          </div>
        </div>
      `).join("")}
    </div>
    <p style="font-size:9px;text-align:center;margin-top:20px;color:var(--fk-mid)">Verified purchases only · Not curated</p>
  `;

  el.innerHTML = `
    <div style="background:var(--fk-light);min-height:100%">
      ${fkHeader({ title: "AI Comparison", backNav: 1 })}

      <!-- Filter chips -->
      <div style="background:white;padding:12px 16px;border-bottom:1px solid var(--fk-border)">
        <div style="display:flex;gap:8px;overflow-x:auto;" class="no-scrollbar">
          ${filterChips}
        </div>
      </div>

      <!-- Product overview cards -->
      <div style="background:white;margin-top:12px;padding:20px 16px">
        <div style="display:flex;gap:12px">
          ${[productA, productB].map((p, idx) => `
            <div class="compare-product-card ${idx === 0 ? "side-a" : "side-b"}">
              <span class="compare-label-badge" style="background:${idx === 0 ? "var(--fk-blue)" : "var(--fk-purple)"}">${idx === 0 ? "A" : "B"}</span>
              <img src="${p.image}" alt="${p.name}" style="width:100%;height:112px;object-fit:contain;border-radius:12px;background:white;margin-bottom:12px" />
              <p style="font-size:11px;font-weight:700;line-height:1.3;color:var(--fk-dark)">${p.short}</p>
              <p style="font-size:16px;font-weight:700;margin-top:8px;color:var(--fk-dark)">${formatPrice(p.price)}</p>
              <p style="font-size:10px;font-weight:600;margin-top:2px;color:var(--fk-green)">${p.discount}% off</p>
              <div style="display:flex;align-items:center;gap:6px;margin-top:8px">
                ${ratingBadgeHTML(p.rating)}
                <span style="font-size:9px;color:var(--fk-mid)">${p.ratingCount}</span>
              </div>
              <div style="display:flex;align-items:center;gap:4px;margin-top:10px">
                <span style="font-size:10px">🚚</span>
                <span style="font-size:9px;font-weight:500;color:var(--fk-green)">Free Tomorrow</span>
              </div>
              <button data-nav="3" style="margin-top:12px;width:100%;font-size:10px;font-weight:600;padding:6px;border-radius:8px;border:1px solid var(--fk-mid);color:var(--fk-mid);background:white;cursor:pointer">Replace</button>
            </div>
          `).join("")}
        </div>
      </div>

      ${accordionSection("specs", "Feature Comparison", specsBody)}
      ${accordionSection("ai", "🤖 AI in Plain Language", aiRows)}
      ${accordionSection("reviews", "Verified Customer Feedback", reviewsBody)}

      <!-- AI Chat CTA -->
      <div style="background:white;margin-top:12px;padding:20px;margin-bottom:12px">
        <button class="gradient-cta-btn" data-nav="4">
          <div style="display:flex;align-items:center;gap:12px">
            <span class="cta-icon">✨</span>
            <div style="text-align:left">
              <p class="gradient-cta-title">Ask AI Assistant</p>
              <p class="gradient-cta-sub">Which phone is better for you?</p>
            </div>
          </div>
          <span style="font-size:18px">›</span>
        </button>
      </div>
    </div>
  `;
}

// ── Screen 3: Customize ───────────────────────────────────────────────────────
function renderScreen3() {
  const el = document.getElementById("screen-3");
  const recent = [
    { name: "OnePlus 12 Pro",    price: 64999, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=80&h=80&fit=crop&auto=format" },
    { name: "Google Pixel 8 Pro", price: 84999, img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=80&h=80&fit=crop&auto=format" },
    { name: "Xiaomi 14 Ultra",   price: 99999, img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=80&h=80&fit=crop&auto=format" },
  ];
  const similar = [
    { name: "Galaxy S24+",    price: 79999, discount: 15, rating: 4.4 },
    { name: "iPhone 15 Plus", price: 89900, discount: 12, rating: 4.3 },
    { name: "Vivo X100 Pro",  price: 89999, discount: 10, rating: 4.2 },
  ];

  el.innerHTML = `
    <div style="background:var(--fk-light);min-height:100%">
      ${fkHeader({ title: "Customize Comparison", backNav: 2 })}

      <!-- Currently comparing -->
      <div style="background:white;margin-top:12px;padding:20px">
        <p class="section-label">Currently Comparing</p>
        <div style="display:flex;align-items:center;gap:12px">
          <div style="flex:1;display:flex;align-items:center;gap:12px;border-radius:16px;padding:12px;background:#EBF3FF">
            <img src="${productA.image}" alt="" style="width:44px;height:44px;object-fit:contain;background:white;border-radius:12px" />
            <div>
              <p style="font-size:11px;font-weight:700;color:var(--fk-dark)">${productA.short}</p>
              <p style="font-size:12px;margin-top:2px;font-weight:600;color:var(--fk-blue)">${formatPrice(productA.price)}</p>
            </div>
          </div>
          <span style="font-size:14px;font-weight:700;color:var(--fk-mid);flex-shrink:0">vs</span>
          <div style="flex:1;display:flex;align-items:center;gap:12px;border-radius:16px;padding:12px;background:#F3E5F5;border:2px solid var(--fk-purple)">
            <img src="${productB.image}" alt="" style="width:44px;height:44px;object-fit:contain;background:white;border-radius:12px;flex-shrink:0" />
            <div style="flex:1;min-width:0">
              <p style="font-size:11px;font-weight:700;color:var(--fk-dark);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${productB.short}</p>
              <p style="font-size:12px;margin-top:2px;font-weight:600;color:var(--fk-purple)">${formatPrice(productB.price)}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Replace / search -->
      <div style="background:white;margin-top:12px;padding:20px">
        <p class="section-label">Replace a Product</p>
        <button data-nav="6" style="width:100%;display:flex;align-items:center;gap:12px;border-radius:12px;padding:12px 16px;border:2px solid var(--fk-blue);background:var(--fk-blue-light);cursor:pointer;text-align:left">
          <span style="font-size:16px;color:var(--fk-blue)">🔍</span>
          <span style="font-size:14px;font-weight:500;color:var(--fk-blue)">Search for a product…</span>
        </button>
      </div>

      <!-- Recently Viewed -->
      <div style="background:white;margin-top:12px;padding:20px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <p class="section-label" style="margin-bottom:0">Recently Viewed</p>
          <button style="font-size:12px;font-weight:600;color:var(--fk-blue);background:none;border:none;cursor:pointer">See all</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          ${recent.map(p => `
            <div style="display:flex;align-items:center;gap:16px">
              <img src="${p.img}" alt="${p.name}" style="width:56px;height:56px;object-fit:contain;border-radius:12px;background:#f5f5f5;flex-shrink:0" />
              <div style="flex:1;min-width:0">
                <p style="font-size:12px;font-weight:700;color:var(--fk-dark);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</p>
                <p style="font-size:12px;margin-top:4px;font-weight:600;color:var(--fk-dark)">${formatPrice(p.price)}</p>
              </div>
              <button data-nav="6" style="flex-shrink:0;font-size:12px;padding:8px 12px;border-radius:8px;font-weight:700;border:1px solid var(--fk-blue);color:var(--fk-blue);background:white;cursor:pointer">Replace</button>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Similar Products -->
      <div style="background:white;margin-top:12px;padding:20px;margin-bottom:12px">
        <p class="section-label">Similar Products</p>
        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:4px" class="no-scrollbar">
          ${similar.map(p => `
            <div style="flex-shrink:0;width:128px;border-radius:16px;padding:12px;background:var(--fk-light);border:1px solid var(--fk-border)">
              <div style="height:64px;background:white;border-radius:12px;margin-bottom:12px;display:flex;align-items:center;justify-content:center;font-size:32px">📱</div>
              <p style="font-size:10px;font-weight:700;line-height:1.3;margin-bottom:4px;color:var(--fk-dark)">${p.name}</p>
              <p style="font-size:12px;font-weight:700;color:var(--fk-dark)">${formatPrice(p.price)}</p>
              <p style="font-size:9px;margin-top:2px;font-weight:600;color:var(--fk-green)">${p.discount}% off</p>
              <div style="margin-top:8px">${ratingBadgeHTML(p.rating)}</div>
              <button data-nav="6" style="margin-top:12px;width:100%;font-size:10px;font-weight:700;padding:6px;border-radius:8px;background:var(--fk-blue);color:white;border:none;cursor:pointer">Compare</button>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

// ── Screen 4: AI Chat ─────────────────────────────────────────────────────────
function renderScreen4() {
  const el = document.getElementById("screen-4");

  const messagesHTML = chatMessages.map(m => `
    <div class="chat-msg-wrap ${m.role}">
      ${m.role === "ai" ? `<div class="chat-avatar">AI</div>` : ""}
      <div class="chat-bubble ${m.role}">
        <p class="chat-bubble-text">${m.text}</p>
        ${m.confidence ? `<p class="chat-bubble-conf">${m.confidence}</p>` : ""}
      </div>
    </div>
  `).join("");

  const chipsHTML = suggestions.map(s => `
    <button class="suggestion-chip" data-suggestion="${s.replace(/"/g, '&quot;')}">${s}</button>
  `).join("");

  el.innerHTML = `
    ${fkHeader({ title: "AI Assistant", backNav: 2 })}

    <!-- Context bar -->
    <div style="padding:12px 16px;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--fk-border);background:white;flex-shrink:0">
      <div style="flex:1;display:flex;align-items:center;gap:8px;border-radius:12px;padding:8px 12px;background:#EBF3FF">
        <img src="${productA.image}" alt="" style="width:20px;height:20px;object-fit:contain;border-radius:4px;background:white" />
        <span style="font-size:10px;font-weight:700;color:var(--fk-blue);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${productA.short}</span>
      </div>
      <span style="font-size:12px;font-weight:700;color:var(--fk-mid);flex-shrink:0">vs</span>
      <div style="flex:1;display:flex;align-items:center;gap:8px;border-radius:12px;padding:8px 12px;background:#F3E5F5">
        <img src="${productB.image}" alt="" style="width:20px;height:20px;object-fit:contain;border-radius:4px;background:white" />
        <span style="font-size:10px;font-weight:700;color:var(--fk-purple);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${productB.short}</span>
      </div>
    </div>

    <!-- Messages -->
    <div class="chat-messages-area" id="chat-messages-area" style="background:#F6F8FF">
      ${messagesHTML}
    </div>

    <!-- Input area -->
    <div class="chat-input-area">
      <div style="display:flex;gap:8px;overflow-x:auto;margin-bottom:12px" class="no-scrollbar">
        ${chipsHTML}
      </div>
      <div class="chat-input-row">
        <input type="text" id="chat-input" placeholder="Ask about these products…" />
        <button class="chat-send-btn" id="chat-send-btn">➤</button>
      </div>
      <p style="font-size:9px;text-align:center;margin-top:8px;color:var(--fk-mid)">Based on verified reviews · Not a recommendation</p>
    </div>
  `;

  // Scroll messages to bottom
  setTimeout(() => {
    const area = document.getElementById("chat-messages-area");
    if (area) area.scrollTop = area.scrollHeight;
  }, 50);
}

function sendChatMessage(text) {
  const q = text.trim();
  if (!q) return;
  const resp = aiResponses[q] || {
    text: "I'm analyzing that based on verified reviews and specs. Both products have their strengths — let me break it down for your use case.",
    confidence: "Based on verified purchase data",
  };
  chatMessages.push({ role: "user", text: q });
  chatMessages.push({ role: "ai", text: resp.text, confidence: resp.confidence });
  renderScreen4();
}

// ── Screen 5: Insights ────────────────────────────────────────────────────────
function renderScreen5() {
  const el = document.getElementById("screen-5");
  const insights = [
    { emoji: "🔋", title: "Battery",     winner: "A", winnerLabel: "Galaxy S24 Ultra"  },
    { emoji: "📷",  title: "Camera",      winner: "B", winnerLabel: "iPhone 15 Pro Max" },
    { emoji: "⚡",  title: "Display",     winner: "A", winnerLabel: "Galaxy S24 Ultra"  },
    { emoji: "💻",  title: "Performance", winner: "B", winnerLabel: "iPhone 15 Pro Max" },
    { emoji: "📈",  title: "Value",       winner: "A", winnerLabel: "Galaxy S24 Ultra"  },
    { emoji: "🏆",  title: "Gaming",      winner: "A", winnerLabel: "Galaxy S24 Ultra"  },
  ];
  const scoreA = insights.filter(i => i.winner === "A").length;
  const scoreB = 6 - scoreA;

  const segBar = insights.map(ins => `
    <div class="score-seg" style="background:${ins.winner === "A" ? "var(--fk-blue)" : "var(--fk-purple)"}"></div>
  `).join("");

  const categoryRows = insights.map(ins => `
    <div class="category-row" style="margin-bottom:20px">
      <div class="category-icon-wrap">${ins.emoji}</div>
      <p style="flex:1;font-size:12px;font-weight:600;color:var(--fk-dark)">${ins.title}</p>
      <span class="category-winner-chip ${ins.winner === "A" ? "winner-a" : "winner-b"}">
        ${ins.winner === "A" ? "S24 Ultra" : "iPhone 15"}
      </span>
    </div>
  `).join("");

  const strengthsA = ["Bigger battery", "S Pen included", "45W fast charge", "Better value"];
  const strengthsB = ["Best video quality", "Titanium build", "iOS ecosystem", "Compact & light"];

  el.innerHTML = `
    <div style="background:var(--fk-light);min-height:100%">
      ${fkHeader({ title: "Comparison Insights", backNav: 2 })}

      <!-- Score card -->
      <div class="insights-score-wrap">
        <div class="insights-product-row">
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px">
            <img src="${productA.image}" alt="${productA.short}" class="insights-product-img" style="background:#EBF3FF" />
            <p style="font-size:10px;font-weight:600;text-align:center;line-height:1.3;color:var(--fk-dark)">Galaxy S24 Ultra</p>
          </div>
          <div class="insights-score-nums">
            <div class="insights-score-main">
              <span class="score-a">${scoreA}</span>
              <span class="score-sep">–</span>
              <span class="score-b">${scoreB}</span>
            </div>
            <p class="score-sub">categories won</p>
          </div>
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px">
            <img src="${productB.image}" alt="${productB.short}" class="insights-product-img" style="background:#F3E5F5" />
            <p style="font-size:10px;font-weight:600;text-align:center;line-height:1.3;color:var(--fk-dark)">iPhone 15 Pro Max</p>
          </div>
        </div>
        <div class="score-seg-bar">${segBar}</div>
        <div style="display:flex;justify-content:space-between;margin-top:8px">
          <span style="font-size:9px;font-weight:600;color:var(--fk-blue)">${scoreA} wins</span>
          <span style="font-size:9px;color:var(--fk-mid)">6 categories</span>
          <span style="font-size:9px;font-weight:600;color:var(--fk-purple)">${scoreB} wins</span>
        </div>
      </div>

      <!-- Category breakdown -->
      <div style="background:white;margin-top:16px;padding:24px">
        <p style="font-size:12px;font-weight:700;margin-bottom:20px;color:var(--fk-dark)">Category Breakdown</p>
        ${categoryRows}
      </div>

      <!-- Strengths -->
      <div style="background:white;margin-top:16px;padding:24px">
        <p style="font-size:12px;font-weight:700;margin-bottom:20px;color:var(--fk-dark)">Key Strengths</p>
        <div style="display:flex;gap:20px">
          <div style="flex:1">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
              <div style="width:4px;height:16px;border-radius:2px;background:var(--fk-blue)"></div>
              <p style="font-size:11px;font-weight:700;color:var(--fk-blue)">S24 Ultra</p>
            </div>
            ${strengthsA.map(s => `
              <div class="strength-item">
                <span class="strength-check" style="color:var(--fk-green)">✓</span>
                <p class="strength-text">${s}</p>
              </div>
            `).join("")}
          </div>
          <div style="width:1px;background:var(--fk-border);align-self:stretch"></div>
          <div style="flex:1">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
              <div style="width:4px;height:16px;border-radius:2px;background:var(--fk-purple)"></div>
              <p style="font-size:11px;font-weight:700;color:var(--fk-purple)">iPhone 15</p>
            </div>
            ${strengthsB.map(s => `
              <div class="strength-item">
                <span class="strength-check" style="color:var(--fk-purple)">✓</span>
                <p class="strength-text">${s}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- AI nudge -->
      <div style="margin:16px 20px 0">
        <button data-nav="4" style="width:100%;display:flex;align-items:center;gap:12px;padding:16px 20px;border-radius:16px;background:var(--fk-blue);color:white;border:none;cursor:pointer">
          <span style="font-size:16px">✨</span>
          <div style="text-align:left">
            <p style="font-size:14px;font-weight:700">Still unsure?</p>
            <p style="font-size:10px;margin-top:2px;opacity:0.75">Ask AI which suits you better</p>
          </div>
          <span style="font-size:18px;margin-left:auto">›</span>
        </button>
      </div>

      <!-- Buy buttons -->
      <div style="margin:12px 20px 24px;display:flex;gap:12px">
        <button style="flex:1;padding:14px;border-radius:12px;font-size:12px;font-weight:700;color:white;background:var(--fk-blue);border:none;cursor:pointer">Buy S24 Ultra</button>
        <button style="flex:1;padding:14px;border-radius:12px;font-size:12px;font-weight:700;color:white;background:var(--fk-purple);border:none;cursor:pointer">Buy iPhone 15</button>
      </div>
    </div>
  `;
}

// ── Screen 6: Add Product ─────────────────────────────────────────────────────
function renderScreen6() {
  const el = document.getElementById("screen-6");

  const filtered = allProducts.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchQ = searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQ;
  });

  const catChips = categories.map(c => `
    <button class="s6-cat-chip ${activeCategory === c.label ? "active" : ""}" data-category="${c.label}">
      <span>${c.emoji}</span> ${c.label}
    </button>
  `).join("");

  const trendingHTML = searchQuery === "" ? `
    <div style="margin:20px 16px 0">
      <p style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:12px;color:var(--fk-mid)">📈 Trending</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${trendingSearches.map(t => `
          <button class="trending-chip" data-trending="${t}">${t}</button>
        `).join("")}
      </div>
    </div>
  ` : "";

  const clearBtn = searchQuery ? `<button data-action="clear-search" style="font-size:12px;color:var(--fk-mid);background:none;border:none;cursor:pointer">✕</button>` : "";

  const productListHTML = filtered.length === 0 ? `
    <div style="display:flex;flex-direction:column;align-items:center;padding:64px 0;gap:12px">
      <span style="font-size:40px">🔍</span>
      <p style="font-size:14px;font-weight:700;color:var(--fk-dark)">No products found</p>
      <p style="font-size:12px;color:var(--fk-mid)">Try a different name or brand</p>
    </div>
  ` : filtered.map(p => {
    const isAdded = addedProductId === p.id;
    const tagColor = p.tag === "TOP RATED" ? "var(--fk-green)" : p.tag === "NEW" ? "var(--fk-purple)" : "var(--fk-orange)";
    return `
      <div class="product-list-card ${isAdded ? "added" : ""}" style="margin-bottom:12px">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.name}" />
          ${p.tag ? `<span class="product-tag" style="background:${tagColor}">${p.tag}</span>` : ""}
        </div>
        <div style="flex:1;min-width:0;padding:12px 0">
          <p style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--fk-mid)">${p.brand}</p>
          <p style="font-size:12px;font-weight:700;margin-top:4px;color:var(--fk-dark);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</p>
          <div style="display:flex;align-items:center;gap:6px;margin-top:8px">
            ${ratingBadgeHTML(p.rating)}
            <span style="font-size:9px;color:var(--fk-mid)">${p.ratingCount}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:6px;margin-top:8px">
            <span style="font-size:14px;font-weight:700;color:var(--fk-dark)">${formatPrice(p.price)}</span>
            <span style="font-size:9px;font-weight:600;color:var(--fk-green)">${p.discount}% off</span>
          </div>
        </div>
        <button class="add-btn ${isAdded ? "added-state" : ""}" data-add="${p.id}">
          <span class="add-btn-icon">${isAdded ? "✓" : "+"}</span>
          <span>${isAdded ? "Added!" : "Add"}</span>
        </button>
      </div>
    `;
  }).join("");

  el.innerHTML = `
    <!-- Custom sticky header -->
    <div class="s6-header">
      <div class="s6-search-bar">
        <button data-nav="1" style="color:white;font-size:20px;background:none;border:none;cursor:pointer;padding:4px;flex-shrink:0">←</button>
        <div class="s6-search-input-wrap">
          <span style="color:var(--fk-blue);font-size:14px">🔍</span>
          <input type="text" id="s6-search" placeholder="Search product to compare..." value="${searchQuery}" />
          ${clearBtn}
        </div>
      </div>
      <div class="s6-cats">
        ${catChips}
      </div>
    </div>

    <!-- Context banner -->
    <div class="context-banner">
      <div style="display:flex;align-items:center;gap:10px;flex:1">
        <div class="context-thumb">
          <img src="${productA.image}" alt="" />
        </div>
        <div>
          <p style="font-size:10px;font-weight:700;color:white">${productA.short}</p>
          <p style="font-size:9px;margin-top:2px;color:var(--fk-yellow)">${formatPrice(productA.price)}</p>
        </div>
      </div>
      <span class="context-vs">vs</span>
      <div class="context-pick">
        <span style="font-size:12px">+</span>
        <span>Pick below</span>
      </div>
    </div>

    ${trendingHTML}

    <!-- Results label -->
    <div style="padding:20px 16px 8px;display:flex;align-items:center;justify-content:space-between">
      <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--fk-mid)">
        ${searchQuery ? `${filtered.length} results` : "Popular"}
      </p>
      ${filtered.length > 0 ? `<p style="font-size:10px;color:var(--fk-mid)">Tap card to add</p>` : ""}
    </div>

    <!-- Product list -->
    <div style="padding:0 16px 20px">
      ${productListHTML}
    </div>
  `;

  // Focus search
  setTimeout(() => {
    const input = document.getElementById("s6-search");
    if (input && searchQuery === "") input.focus();
  }, 50);
}

function handleAddProduct(id) {
  addedProductId = id;
  renderScreen6();
  setTimeout(() => {
    addedProductId = null;
    navigate(2);
  }, 800);
}

// ── Event Delegation ──────────────────────────────────────────────────────────
document.addEventListener("click", function(e) {
  const target = e.target.closest("[data-nav]");
  if (target) {
    const screen = parseInt(target.getAttribute("data-nav"));
    navigate(screen);
    return;
  }

  // Compare button (screen 1)
  if (e.target.closest("[data-action='compare-btn']")) {
    inTray = true;
    showTray = true;
    renderScreen1();
    return;
  }

  // Close tray
  if (e.target.closest("[data-action='close-tray']")) {
    showTray = false;
    renderScreen1();
    return;
  }

  // Remove from tray
  if (e.target.closest("[data-action='remove-tray']")) {
    inTray = false;
    showTray = false;
    renderScreen1();
    return;
  }

  // Filter chips (screen 2)
  const filterTarget = e.target.closest("[data-filter]");
  if (filterTarget) {
    activeFilter = filterTarget.getAttribute("data-filter");
    renderScreen2();
    return;
  }

  // Accordion (screen 2)
  const accordionTarget = e.target.closest("[data-accordion]");
  if (accordionTarget) {
    const id = accordionTarget.getAttribute("data-accordion");
    expandedSection = expandedSection === id ? null : id;
    renderScreen2();
    return;
  }

  // Category chips (screen 6)
  const catTarget = e.target.closest("[data-category]");
  if (catTarget) {
    activeCategory = catTarget.getAttribute("data-category");
    renderScreen6();
    return;
  }

  // Trending search (screen 6)
  const trendTarget = e.target.closest("[data-trending]");
  if (trendTarget) {
    searchQuery = trendTarget.getAttribute("data-trending");
    renderScreen6();
    return;
  }

  // Clear search
  if (e.target.closest("[data-action='clear-search']")) {
    searchQuery = "";
    renderScreen6();
    return;
  }

  // Add product (screen 6)
  const addTarget = e.target.closest("[data-add]");
  if (addTarget) {
    handleAddProduct(addTarget.getAttribute("data-add"));
    return;
  }

  // Suggestion chips (screen 4)
  const suggTarget = e.target.closest("[data-suggestion]");
  if (suggTarget) {
    sendChatMessage(suggTarget.getAttribute("data-suggestion"));
    return;
  }

  // Chat send btn
  if (e.target.closest("#chat-send-btn")) {
    const input = document.getElementById("chat-input");
    if (input) sendChatMessage(input.value);
    return;
  }

  // AI badge orb
  if (e.target.closest(".ai-badge .ai-orb")) {
    navigate(4);
    return;
  }
});

document.addEventListener("input", function(e) {
  if (e.target.id === "s6-search") {
    searchQuery = e.target.value;
    renderScreen6();
  }
});

document.addEventListener("keydown", function(e) {
  if (e.key === "Enter" && e.target.id === "chat-input") {
    sendChatMessage(e.target.value);
  }
});

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function() {
  // Render all screens
  renderScreen1();
  renderScreen2();
  renderScreen3();
  renderScreen4();
  renderScreen5();
  renderScreen6();

  // Set screen 1 active
  navigate(1);
});
