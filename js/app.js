/* ==========================================================================
   MISSPAT INTERIOR DESIGN - MAIN APPLICATION CORE
   ========================================================================== */

const PRODUCTS_DATA = [
  {
    id: 'mp-tile-01',
    name: 'Statuario Ultra White Polished Porcelain Tile',
    category: 'Floors',
    subCategory: 'Porcelain Tiles',
    price: 3200,
    unit: 'm²',
    boxCoverage: 1.44,
    size: '60x120 cm',
    image: 'assets/images/misspat_hero_banner.jpg',
    rating: 4.9,
    reviewsCount: 38,
    badge: 'BESTSELLER',
    badgeClass: 'badge-gold',
    inStock: true,
    sku: 'MP-POR-60120-ST',
    description: 'Luxury Statuario marble-effect porcelain tile with high gloss mirror finish. Ideal for living rooms, hotel foyers, and opulent master suites.'
  },
  {
    id: 'mp-tile-02',
    name: 'Graphite Dark Grey Textured Stone Tile',
    category: 'Walls',
    subCategory: 'Feature & Wall Tiles',
    price: 2450,
    unit: 'm²',
    boxCoverage: 1.44,
    size: '60x60 cm',
    image: 'assets/images/misspat_bathroom_suite.jpg',
    rating: 4.8,
    reviewsCount: 24,
    badge: 'CTM SELECT',
    badgeClass: 'badge-emerald',
    inStock: true,
    sku: 'MP-WAL-6060-GR',
    description: 'Dramatic dark grey slate-textured ceramic tile. Non-reflective matte surface perfect for luxury spa bathrooms, feature walls, and shower enclosures.'
  },
  {
    id: 'mp-wood-03',
    name: 'Nordic Honey Oak Wood Plank Porcelain Tile',
    category: 'Floors',
    subCategory: 'Wood Look Tiles',
    price: 2800,
    unit: 'm²',
    boxCoverage: 1.20,
    size: '20x120 cm',
    image: 'assets/images/misspat_wood_flooring_suite.jpg',
    rating: 5.0,
    reviewsCount: 42,
    badge: 'PROMO',
    badgeClass: 'badge-gold',
    inStock: true,
    sku: 'MP-WOD-20120-HO',
    description: 'Warm timber aesthetics with the zero-maintenance durability of porcelain. Realistic wood grain texture resistant to water, scratches, and stains.'
  },
  {
    id: 'mp-kt-04',
    name: 'Artisan Glossy White Herringbone Backsplash Tile',
    category: 'Walls',
    subCategory: 'Kitchen Wall Tiles',
    price: 2150,
    unit: 'm²',
    boxCoverage: 1.00,
    size: '7.5x30 cm',
    image: 'assets/images/misspat_kitchen_suite.jpg',
    rating: 4.7,
    reviewsCount: 19,
    badge: 'NEW',
    badgeClass: 'badge-emerald',
    inStock: true,
    sku: 'MP-KTC-7530-WH',
    description: 'Handcrafted subway ceramic tile with subtle undulating surface. Refracts natural kitchen light beautifully.'
  },
  {
    id: 'mp-bath-05',
    name: 'Tivoli Freestanding Acrylic Oval Bathtub (1700mm)',
    category: 'Bathrooms',
    subCategory: 'Baths & Sanitaryware',
    price: 85000,
    unit: 'pc',
    boxCoverage: 1.00,
    size: '1700x800x600 mm',
    image: 'assets/images/misspat_bathroom_suite.jpg',
    rating: 4.9,
    reviewsCount: 15,
    badge: 'LUXURY SUITE',
    badgeClass: 'badge-gold',
    inStock: true,
    sku: 'MP-BAT-1700-TV',
    description: 'Double-ended seamless acrylic freestanding bath with overflow waste. Deep soak ergonomics with modern minimalist lines.'
  },
  {
    id: 'mp-tap-06',
    name: 'Tivoli Matt Black High-Rise Basin Mixer Tap',
    category: 'Bathrooms',
    subCategory: 'Taps & Mixers',
    price: 12500,
    unit: 'pc',
    boxCoverage: 1.00,
    size: 'Standard Countertop',
    image: 'assets/images/misspat_bathroom_suite.jpg',
    rating: 4.8,
    reviewsCount: 31,
    badge: 'TRENDING',
    badgeClass: 'badge-gold',
    inStock: true,
    sku: 'MP-TAP-MB-01',
    description: 'High-grade brass body with durable electroplated matte black finish. Precision ceramic disc cartridge for smooth water flow.'
  },
  {
    id: 'mp-mix-07',
    name: 'Gourmet Brushed Brass Pull-Out Kitchen Sink Mixer',
    category: 'Kitchens',
    subCategory: 'Kitchen Mixers',
    price: 18900,
    unit: 'pc',
    boxCoverage: 1.00,
    size: '360° Swivel',
    image: 'assets/images/misspat_kitchen_suite.jpg',
    rating: 4.9,
    reviewsCount: 27,
    badge: 'CTM SELECT',
    badgeClass: 'badge-emerald',
    inStock: true,
    sku: 'MP-KMIX-BR-02',
    description: 'Dual-spray pull-down nozzle for effortless sink cleaning. Premium warm gold brushed finish resistant to tarnishing.'
  },
  {
    id: 'mp-adh-08',
    name: 'CTM High Grip Waterproof Tile Adhesive (20kg Bag)',
    category: 'Adhesives & Care',
    subCategory: 'Tile Adhesives',
    price: 950,
    unit: 'pc',
    boxCoverage: 4.00,
    size: '20kg Bag',
    image: 'assets/images/misspat_hero_banner.jpg',
    rating: 4.8,
    reviewsCount: 56,
    badge: 'ESSENTIAL',
    badgeClass: 'badge-gold',
    inStock: true,
    sku: 'MP-ADH-20KG-HG',
    description: 'Polymer-modified cementitious tile adhesive for porcelain & ceramic tiles. Suitable for indoor & wet areas.'
  }
];

class AppEngine {
  constructor() {
    this.filteredProducts = [...PRODUCTS_DATA];
    this.currentCategory = 'All';
    this.currentSort = 'default';
    this.searchQuery = '';
    
    this.init();
  }

  init() {
    this.renderProducts();
    this.bindEvents();
    this.initSearchAutocomplete();
  }

  bindEvents() {
    // Category Navigation
    const navLinks = document.querySelectorAll('.nav-link[data-category]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.currentCategory = e.currentTarget.dataset.category;
        this.applyFilters();
      });
    });

    // Category Checkboxes in Sidebar
    const catCheckboxes = document.querySelectorAll('.filter-cat-checkbox');
    catCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => this.applyFilters());
    });

    // Sort Select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        this.applyFilters();
      });
    }

    // Consultation Booking Form
    const consultForm = document.getElementById('consultBookingForm');
    if (consultForm) {
      consultForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleConsultationBooking();
      });
    }

    // Modal Close Triggers
    const modalCloseBtns = document.querySelectorAll('.modal-close-btn');
    modalCloseBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
      });
    });
  }

  applyFilters() {
    let result = [...PRODUCTS_DATA];

    // Filter Category
    if (this.currentCategory !== 'All') {
      result = result.filter(p => p.category === this.currentCategory || p.subCategory.includes(this.currentCategory));
    }

    // Filter Search Query
    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }

    // Sorting
    if (this.currentSort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.currentSort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.currentSort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    this.filteredProducts = result;
    this.renderProducts();
  }

  renderProducts() {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('catalogCount');

    if (countEl) {
      countEl.textContent = `Showing ${this.filteredProducts.length} Products`;
    }

    if (!grid) return;

    if (this.filteredProducts.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
          <i class="ri-search-line" style="font-size: 3rem; color: var(--text-muted);"></i>
          <h3 style="font-family: var(--font-heading); margin-top: 1rem;">No Products Found</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem;">Try adjusting your search terms or filter selections.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = this.filteredProducts.map(p => `
      <div class="product-card">
        <div class="product-thumb-wrapper">
          <img src="${p.image}" alt="${p.name}" class="product-thumb" loading="lazy">
          <div class="product-badges">
            <span class="badge ${p.badgeClass}">${p.badge}</span>
          </div>
          <button class="wishlist-toggle-btn" onclick="window.cartManager.toggleWishlist(${JSON.stringify(p).replace(/"/g, '&quot;')})">
            <i class="ri-heart-line"></i>
          </button>
          <div class="quick-view-overlay">
            <button class="btn btn-primary btn-sm" onclick="window.appEngine.openQuickView('${p.id}')">
              <i class="ri-eye-line"></i> Quick View
            </button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-category-tag">${p.category} • ${p.size}</div>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-sku">SKU: ${p.sku}</div>
          <div class="product-meta-row">
            <span class="rating-stars"><i class="ri-star-fill"></i> ${p.rating}</span>
            <span>(${p.reviewsCount} reviews)</span>
          </div>
          <div class="product-price-row">
            <div>
              <div class="price-main">KES ${p.price.toLocaleString()}</div>
              <div class="price-unit">per ${p.unit} ${p.unit === 'm²' ? `(~${p.boxCoverage}m²/box)` : ''}</div>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.cartManager.addItem(${JSON.stringify(p).replace(/"/g, '&quot;')})">
              <i class="ri-add-line"></i> Add
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  initSearchAutocomplete() {
    const searchInput = document.getElementById('searchInput');
    const dropdown = document.getElementById('searchResultsDropdown');

    if (!searchInput || !dropdown) return;

    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      this.searchQuery = q;

      if (q.length < 2) {
        dropdown.classList.remove('active');
        this.applyFilters();
        return;
      }

      const matches = PRODUCTS_DATA.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) || 
        p.sku.toLowerCase().includes(q)
      ).slice(0, 5);

      if (matches.length > 0) {
        dropdown.innerHTML = matches.map(p => `
          <div class="search-result-item" onclick="window.appEngine.openQuickView('${p.id}')">
            <img src="${p.image}" class="search-result-thumb">
            <div>
              <div style="font-weight:700; font-size:0.9rem;">${p.name}</div>
              <div style="font-size:0.8rem; color:var(--accent-gold); font-weight:800;">KES ${p.price.toLocaleString()} / ${p.unit}</div>
            </div>
          </div>
        `).join('');
        dropdown.classList.add('active');
      } else {
        dropdown.classList.remove('active');
      }

      this.applyFilters();
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  }

  openQuickView(productId) {
    const p = PRODUCTS_DATA.find(item => item.id === productId);
    if (!p) return;

    const modal = document.getElementById('quickViewModal');
    const container = document.getElementById('quickViewContainer');

    if (!modal || !container) return;

    container.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;">
        <div>
          <img src="${p.image}" style="width: 100%; border-radius: var(--radius-md); box-shadow: var(--shadow-md);">
        </div>
        <div>
          <span class="badge ${p.badgeClass}">${p.badge}</span>
          <h2 style="font-family: var(--font-heading); font-size: 1.5rem; margin: 0.5rem 0;">${p.name}</h2>
          <p style="color: var(--text-light); font-size: 0.85rem; margin-bottom: 1rem;">SKU: ${p.sku}</p>
          <div style="font-size: 1.6rem; font-weight: 800; color: var(--accent-gold); margin-bottom: 1rem;">
            KES ${p.price.toLocaleString()} <span style="font-size:0.9rem; color:var(--text-muted); font-weight:400;">per ${p.unit}</span>
          </div>
          <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.5;">${p.description}</p>
          
          <div style="background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
            <div style="font-size: 0.85rem; font-weight: 700; margin-bottom: 0.4rem;">Specifications:</div>
            <ul style="font-size: 0.85rem; color: var(--text-muted); padding-left: 1.25rem;">
              <li>Tile Size: ${p.size}</li>
              <li>Box Coverage: ${p.boxCoverage} m² / box</li>
              <li>Finish: Porcelain High-Resistance Glaze</li>
              <li>CTM Quality Warranty: 10 Years</li>
            </ul>
          </div>

          <div style="display: flex; gap: 1rem;">
            <button class="btn btn-primary" style="flex:1;" onclick="window.cartManager.addItem(${JSON.stringify(p).replace(/"/g, '&quot;')}); document.getElementById('quickViewModal').classList.remove('active');">
              <i class="ri-shopping-cart-line"></i> Add to Quote
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('active');
  }

  handleConsultationBooking() {
    const name = document.getElementById('bookingName')?.value;
    const phone = document.getElementById('bookingPhone')?.value;
    const service = document.getElementById('bookingService')?.value;

    if (!name || !phone) {
      alert("Please fill in your name and phone number.");
      return;
    }

    window.cartManager.showToast(`Thank you ${name}! Your MissPat Interior Consult has been scheduled. We will call ${phone} shortly.`);
    document.getElementById('consultBookingForm').reset();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.appEngine = new AppEngine();
});
