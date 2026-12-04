/* =========================================================
   IMBALY FUNERAL HOME — MAIN SCRIPT
   55 catalogue items · IFH-43 to IFH-55 awaiting prices
   ========================================================= */

// ===== LATEST WORK (Home Page) =====
const latestWork = [
  { title: "Standard Grave Finish", category: "Standard", image: "images/home-work-01.jpg" },
  { title: "Premium Granite Memorial", category: "Premium", image: "images/home-work-02.jpg" },
  { title: "Custom Family Monument", category: "Luxury", image: "images/home-work-03.jpg" },
  { title: "Elegant Marble Headstone", category: "Premium", image: "images/home-work-04.jpg" },
  { title: "Bronze Plaque Tribute", category: "Standard", image: "images/home-work-05.jpg" },
  { title: "Luxury Estate Memorial", category: "Luxury", image: "images/home-work-06.jpg" }
];

// ===== FULL CATALOG =====
// IFH-01 to IFH-42 sorted by price (lowest to highest)
// IFH-43 to IFH-55 = NEW designs, price still to be confirmed (leave price: "" until then)
const catalogItems = [
  { id: 1, refId: "IFH-01", title: "Grave Construction 01", category: "standard", priceNum: 3500, price: "R3,500", description: "Basic grave construction and neat finishing.", image: "images/catalog-01.jpg" },
  { id: 2, refId: "IFH-02", title: "Grave Construction 02", category: "standard", priceNum: 7000, price: "R7,000", description: "Quality grave construction with durable materials.", image: "images/catalog-02.jpg" },
  { id: 3, refId: "IFH-03", title: "Grave Construction 03", category: "standard", priceNum: 7900, price: "R7,900", description: "Durable and neatly finished grave construction.", image: "images/catalog-03.jpg" },
  { id: 4, refId: "IFH-04", title: "Grave Construction 04", category: "standard", priceNum: 8900, price: "R8,900", description: "Standard construction with attention to detail.", image: "images/catalog-04.jpg" },
  { id: 5, refId: "IFH-05", title: "Grave Construction 05", category: "standard", priceNum: 11400, price: "R11,400", description: "Quality materials and professional finishing.", image: "images/catalog-05.jpg" },
  { id: 6, refId: "IFH-06", title: "Grave Construction 06", category: "standard", priceNum: 11400, price: "R11,400", description: "Reliable and well-crafted grave construction.", image: "images/catalog-06.jpg" },
  { id: 7, refId: "IFH-07", title: "Grave Construction 07", category: "standard", priceNum: 12000, price: "R12,000", description: "Solid construction with a clean, respectful finish.", image: "images/catalog-07.jpg" },
  { id: 8, refId: "IFH-08", title: "Grave Construction 08", category: "standard", priceNum: 13500, price: "R13,500", description: "Enhanced finishing with durable materials.", image: "images/catalog-08.jpg" },
  { id: 9, refId: "IFH-09", title: "Grave Construction 09", category: "standard", priceNum: 14000, price: "R14,000", description: "Well-structured grave construction with care.", image: "images/catalog-09.jpg" },
  { id: 10, refId: "IFH-10", title: "Grave Construction 10", category: "standard", priceNum: 14500, price: "R14,500", description: "Quality craftsmanship at an accessible price.", image: "images/catalog-10.jpg" },
  { id: 11, refId: "IFH-11", title: "Grave Construction 11", category: "premium", priceNum: 15500, price: "R15,500", description: "Premium materials with superior finishing.", image: "images/catalog-11.jpg" },
  { id: 12, refId: "IFH-12", title: "Grave Construction 12", category: "premium", priceNum: 16500, price: "R16,500", description: "Elegant design with long-lasting durability.", image: "images/catalog-12.jpg" },
  { id: 13, refId: "IFH-13", title: "Grave Construction 13", category: "premium", priceNum: 16500, price: "R16,500", description: "Refined finishing and robust construction.", image: "images/catalog-13.jpg" },
  { id: 14, refId: "IFH-14", title: "Grave Construction 14", category: "premium", priceNum: 16500, price: "R16,500", description: "High-quality build with detailed attention.", image: "images/catalog-14.jpg" },
  { id: 15, refId: "IFH-15", title: "Grave Construction 15", category: "premium", priceNum: 18800, price: "R18,800", description: "Premium grave construction with elegant touches.", image: "images/catalog-15.jpg" },
  { id: 16, refId: "IFH-16", title: "Grave Construction 16", category: "premium", priceNum: 19000, price: "R19,000", description: "Superior craftsmanship and durable materials.", image: "images/catalog-16.jpg" },
  { id: 17, refId: "IFH-17", title: "Grave Construction 17", category: "premium", priceNum: 19000, price: "R19,000", description: "Well-crafted memorial with a polished finish.", image: "images/catalog-17.jpg" },
  { id: 18, refId: "IFH-18", title: "Grave Construction 18", category: "premium", priceNum: 22000, price: "R22,000", description: "High-end construction with exceptional detail.", image: "images/catalog-18.jpg" },
  { id: 19, refId: "IFH-19", title: "Grave Construction 19", category: "premium", priceNum: 22000, price: "R22,000", description: "Premium quality with a timeless design.", image: "images/catalog-19.jpg" },
  { id: 20, refId: "IFH-20", title: "Grave Construction 20", category: "premium", priceNum: 25000, price: "R25,000", description: "Luxurious finish with robust structural integrity.", image: "images/catalog-20.jpg" },
  { id: 21, refId: "IFH-21", title: "Grave Construction 21", category: "premium", priceNum: 25000, price: "R25,000", description: "Expertly crafted with premium grade materials.", image: "images/catalog-21.jpg" },
  { id: 22, refId: "IFH-22", title: "Grave Construction 22", category: "premium", priceNum: 27000, price: "R27,000", description: "Sophisticated design with lasting quality.", image: "images/catalog-22.jpg" },
  { id: 23, refId: "IFH-23", title: "Grave Construction 23", category: "premium", priceNum: 28000, price: "R28,000", description: "Beautifully finished with superior construction.", image: "images/catalog-23.jpg" },
  { id: 24, refId: "IFH-24", title: "Grave Construction 24", category: "premium", priceNum: 29500, price: "R29,500", description: "Premium tier construction with elegant styling.", image: "images/catalog-24.jpg" },
  { id: 25, refId: "IFH-25", title: "Grave Construction 25", category: "premium", priceNum: 34000, price: "R34,000", description: "High-end materials with meticulous craftsmanship.", image: "images/catalog-25.jpg" },
  { id: 26, refId: "IFH-26", title: "Grave Construction 26", category: "premium", priceNum: 34000, price: "R34,000", description: "Exceptional quality and refined finishing.", image: "images/catalog-26.jpg" },
  { id: 27, refId: "IFH-27", title: "Grave Construction 27", category: "premium", priceNum: 36000, price: "R36,000", description: "Luxury construction with premium detailing.", image: "images/catalog-27.jpg" },
  { id: 28, refId: "IFH-28", title: "Grave Construction 28", category: "premium", priceNum: 38000, price: "R38,000", description: "Top-tier craftsmanship and durable design.", image: "images/catalog-28.jpg" },
  { id: 29, refId: "IFH-29", title: "Grave Construction 29", category: "premium", priceNum: 39000, price: "R39,000", description: "Elegant and robust premium construction.", image: "images/catalog-29.jpg" },
  { id: 30, refId: "IFH-30", title: "Grave Construction 30", category: "luxury", priceNum: 42000, price: "R42,000", description: "Luxury grade materials with exquisite finishing.", image: "images/catalog-30.jpg" },
  { id: 31, refId: "IFH-31", title: "Grave Construction 31", category: "luxury", priceNum: 43000, price: "R43,000", description: "Premium luxury design with superior durability.", image: "images/catalog-31.jpg" },
  { id: 32, refId: "IFH-32", title: "Grave Construction 32", category: "luxury", priceNum: 44000, price: "R44,000", description: "High-end construction with meticulous attention to detail.", image: "images/catalog-32.jpg" },
  { id: 33, refId: "IFH-33", title: "Grave Construction 33", category: "luxury", priceNum: 45000, price: "R45,000", description: "Exceptional luxury craftsmanship and materials.", image: "images/catalog-33.jpg" },
  { id: 34, refId: "IFH-34", title: "Grave Construction 34", category: "luxury", priceNum: 45000, price: "R45,000", description: "Refined luxury design with lasting quality.", image: "images/catalog-34.jpg" },
  { id: 35, refId: "IFH-35", title: "Grave Construction 35", category: "luxury", priceNum: 46000, price: "R46,000", description: "Premium luxury finish with robust construction.", image: "images/catalog-35.jpg" },
  { id: 36, refId: "IFH-36", title: "Grave Construction 36", category: "luxury", priceNum: 46000, price: "R46,000", description: "Elegant luxury memorial with superior build.", image: "images/catalog-36.jpg" },
  { id: 37, refId: "IFH-37", title: "Grave Construction 37", category: "luxury", priceNum: 48000, price: "R48,000", description: "Top-tier luxury construction and finishing.", image: "images/catalog-37.jpg" },
  { id: 38, refId: "IFH-38", title: "Grave Construction 38", category: "luxury", priceNum: 50000, price: "R50,000", description: "Exclusive luxury design with premium materials.", image: "images/catalog-38.jpg" },
  { id: 39, refId: "IFH-39", title: "Grave Construction 39", category: "luxury", priceNum: 52000, price: "R52,000", description: "Masterpiece luxury construction with exquisite detail.", image: "images/catalog-39.jpg" },
  { id: 40, refId: "IFH-40", title: "Grave Construction 40", category: "luxury", priceNum: 65000, price: "R65,000", description: "Ultimate luxury memorial with unparalleled craftsmanship.", image: "images/catalog-40.jpg" },
  { id: 41, refId: "IFH-41", title: "Grave Construction 41", category: "luxury", priceNum: 74000, price: "R74,000", description: "Bespoke luxury construction with premium finishing.", image: "images/catalog-41.jpg" },
  { id: 42, refId: "IFH-42", title: "Grave Construction 42", category: "luxury", priceNum: 85000, price: "R85,000", description: "The pinnacle of luxury grave construction and design.", image: "images/catalog-42.jpg" },

  // ===== NEW DESIGNS — PRICES PENDING =====
  // When prices arrive: set priceNum (e.g. 20000), price (e.g. "R20,000")
  // and change category to "standard" / "premium" / "luxury" to match the price tier.
  { id: 43, refId: "IFH-43", title: "Grave Construction 43", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-43.jpg" },
  { id: 44, refId: "IFH-44", title: "Grave Construction 44", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-44.jpg" },
  { id: 45, refId: "IFH-45", title: "Grave Construction 45", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-45.jpg" },
  { id: 46, refId: "IFH-46", title: "Grave Construction 46", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-46.jpg" },
  { id: 47, refId: "IFH-47", title: "Grave Construction 47", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-47.jpg" },
  { id: 48, refId: "IFH-48", title: "Grave Construction 48", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-48.jpg" },
  { id: 49, refId: "IFH-49", title: "Grave Construction 49", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-49.jpg" },
  { id: 50, refId: "IFH-50", title: "Grave Construction 50", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-50.jpg" },
  { id: 51, refId: "IFH-51", title: "Grave Construction 51", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-51.jpg" },
  { id: 52, refId: "IFH-52", title: "Grave Construction 52", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-52.jpg" },
  { id: 53, refId: "IFH-53", title: "Grave Construction 53", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-53.jpg" },
  { id: 54, refId: "IFH-54", title: "Grave Construction 54", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-54.jpg" },
  { id: 55, refId: "IFH-55", title: "Grave Construction 55", category: "new", priceNum: null, price: "", description: "Newly completed grave construction. Price to be confirmed — please enquire on WhatsApp.", image: "images/catalog-55.jpg" }
];

// ===== RENDER LATEST WORK =====
const workGrid = document.getElementById('latestWorkGrid');
if (workGrid) {
  latestWork.forEach(item => {
    const el = document.createElement('div');
    el.className = 'work-item';
    el.innerHTML = `
      <div class="work-item-img-container">
        ${item.image ? `<img src="${item.image}" alt="${item.title}" loading="lazy" />` : '<div class="image-placeholder">Image Coming Soon</div>'}
      </div>
      <div class="work-item-overlay">
        <h4>${item.title}</h4>
        <p>${item.category}</p>
      </div>
    `;
    workGrid.appendChild(el);
  });
}

// ===== RENDER CATALOG WITH SMART SEARCH =====
const catalogGrid = document.getElementById('catalogGrid');
const searchInput = document.getElementById('catalogSearch');
let currentFilter = 'all';
let searchQuery = '';

if (catalogGrid) {
  function renderCatalog() {
    catalogGrid.innerHTML = '';
    
    const filtered = catalogItems.filter(item => {
      const matchesFilter = currentFilter === 'all' || item.category === currentFilter;
      const query = searchQuery.toLowerCase().trim();
      
      if (query === '') return matchesFilter;

      // SMART MATCHING: "ifh 43", "IFH-43" and "ifh43" all match
      const cleanQuery = query.replace(/[\s-]/g, '');
      const cleanRefId = item.refId.toLowerCase().replace(/[\s-]/g, '');
      
      const matchesSearch = 
        cleanRefId.includes(cleanQuery) ||
        item.title.toLowerCase().includes(query) ||
        (item.price || '').toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
        
      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--color-muted); padding: 3rem 0; font-size: 1.1rem;">No memorials found matching your search. Try checking the ID (e.g., IFH-01) or price.</p>';
      return;
    }

    filtered.forEach(item => {
      const el = document.createElement('div');
      el.className = 'catalog-item';
      el.dataset.id = item.id;

      const displayCategory = item.category === 'new'
        ? 'New Design'
        : item.category.charAt(0).toUpperCase() + item.category.slice(1);

      const priceHtml = item.price
        ? `<p class="price">${item.price}</p>`
        : `<p class="price price-pending">Price on request</p>`;

      const newBadge = item.category === 'new' ? '<span class="img-new-badge">NEW</span>' : '';
      
      el.innerHTML = `
        <div class="catalog-item-img">
          <span class="img-ref-id">${item.refId}</span>
          ${newBadge}
          ${item.image ? `<img src="${item.image}" alt="${item.title}" loading="lazy" />` : '<div class="image-placeholder">Image Coming Soon</div>'}
        </div>
        <div class="catalog-item-info">
          <p class="category">${displayCategory}</p>
          <h3>${item.title}</h3>
          ${priceHtml}
        </div>
      `;
      el.addEventListener('click', () => openModal(item));
      catalogGrid.appendChild(el);
    });
  }
  
  renderCatalog();

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCatalog();
      
      if (searchQuery.trim() !== '') {
        setTimeout(() => {
          catalogGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    });
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      
      renderCatalog();
    });
  });
}

// ===== MODAL =====
const modal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');

function openModal(item) {
  if (!modal) return;

  const displayCategory = item.category === 'new'
    ? 'New Design'
    : item.category.charAt(0).toUpperCase() + item.category.slice(1);
  
  if (item.image) {
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalImage').style.display = 'block';
  } else {
    document.getElementById('modalImage').style.display = 'none';
  }
  
  document.getElementById('modalRefId').textContent = item.refId;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalCategory').textContent = displayCategory;
  document.getElementById('modalDescription').textContent = item.description;
  document.getElementById('modalPrice').textContent = item.price || 'Price on request';
  
  if (modalWhatsAppBtn) {
    const message = item.price
      ? `Hello Mr Dlamini, I am interested in the tombstone with ID ${item.refId} (${item.title}) priced at ${item.price}. Could you please provide more information?`
      : `Hello Mr Dlamini, I am interested in the tombstone with ID ${item.refId} (${item.title}). Could you please send me the price and more information?`;
    modalWhatsAppBtn.href = `https://wa.me/27730129225?text=${encodeURIComponent(message)}`;
  }
  
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== MOBILE NAV =====
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle) {
  navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
}

// ===== TRANSPARENT NAVBAR SCROLL EFFECT =====
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== PROCESS SCROLLER (Digging & Placing — 7 frames) =====
const processTrack = document.getElementById('processTrack');
const processPrev = document.getElementById('processPrev');
const processNext = document.getElementById('processNext');

if (processTrack) {
  const getStep = () => {
    const frame = processTrack.querySelector('.process-frame');
    if (!frame) return 320;
    const gap = parseFloat(getComputedStyle(processTrack).columnGap || getComputedStyle(processTrack).gap) || 20;
    return frame.offsetWidth + gap;
  };

  const updateArrows = () => {
    if (!processPrev || !processNext) return;
    const maxScroll = processTrack.scrollWidth - processTrack.clientWidth - 2;
    processPrev.style.opacity = processTrack.scrollLeft <= 2 ? '0.35' : '1';
    processPrev.style.pointerEvents = processTrack.scrollLeft <= 2 ? 'none' : 'all';
    processNext.style.opacity = processTrack.scrollLeft >= maxScroll ? '0.35' : '1';
    processNext.style.pointerEvents = processTrack.scrollLeft >= maxScroll ? 'none' : 'all';
  };

  if (processPrev) processPrev.addEventListener('click', () => processTrack.scrollBy({ left: -getStep(), behavior: 'smooth' }));
  if (processNext) processNext.addEventListener('click', () => processTrack.scrollBy({ left: getStep(), behavior: 'smooth' }));

  processTrack.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  window.addEventListener('load', updateArrows);
  updateArrows();

  let isDown = false, startX = 0, startScroll = 0;

  processTrack.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX;
    startScroll = processTrack.scrollLeft;
    processTrack.style.cursor = 'grabbing';
    processTrack.style.scrollBehavior = 'auto';
  });

  const stopDrag = () => {
    isDown = false;
    processTrack.style.cursor = '';
    processTrack.style.scrollBehavior = 'smooth';
  };

  processTrack.addEventListener('mouseleave', stopDrag);
  processTrack.addEventListener('mouseup', stopDrag);

  processTrack.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    processTrack.scrollLeft = startScroll - (e.pageX - startX);
  });
}

// ===== LATEST WORK SCROLLER (left to right) =====
const workTrack = document.getElementById('latestWorkGrid');
const workPrev = document.getElementById('workPrev');
const workNext = document.getElementById('workNext');

if (workTrack) {
  const getWorkStep = () => {
    const frame = workTrack.querySelector('.work-item');
    if (!frame) return 320;
    const gap = parseFloat(getComputedStyle(workTrack).columnGap || getComputedStyle(workTrack).gap) || 20;
    return frame.offsetWidth + gap;
  };

  const updateWorkArrows = () => {
    if (!workPrev || !workNext) return;
    const maxScroll = workTrack.scrollWidth - workTrack.clientWidth - 2;
    workPrev.style.opacity = workTrack.scrollLeft <= 2 ? '0.35' : '1';
    workPrev.style.pointerEvents = workTrack.scrollLeft <= 2 ? 'none' : 'all';
    workNext.style.opacity = workTrack.scrollLeft >= maxScroll ? '0.35' : '1';
    workNext.style.pointerEvents = workTrack.scrollLeft >= maxScroll ? 'none' : 'all';
  };

  if (workPrev) workPrev.addEventListener('click', () => workTrack.scrollBy({ left: -getWorkStep(), behavior: 'smooth' }));
  if (workNext) workNext.addEventListener('click', () => workTrack.scrollBy({ left: getWorkStep(), behavior: 'smooth' }));

  workTrack.addEventListener('scroll', updateWorkArrows);
  window.addEventListener('resize', updateWorkArrows);
  window.addEventListener('load', updateWorkArrows);
  updateWorkArrows();

  let workDown = false, workStartX = 0, workStartScroll = 0;

  workTrack.addEventListener('mousedown', (e) => {
    workDown = true;
    workStartX = e.pageX;
    workStartScroll = workTrack.scrollLeft;
    workTrack.style.cursor = 'grabbing';
    workTrack.style.scrollBehavior = 'auto';
  });

  const stopWorkDrag = () => {
    workDown = false;
    workTrack.style.cursor = '';
    workTrack.style.scrollBehavior = 'smooth';
  };

  workTrack.addEventListener('mouseleave', stopWorkDrag);
  workTrack.addEventListener('mouseup', stopWorkDrag);

  workTrack.addEventListener('mousemove', (e) => {
    if (!workDown) return;
    e.preventDefault();
    workTrack.scrollLeft = workStartScroll - (e.pageX - workStartX);
  });
}
