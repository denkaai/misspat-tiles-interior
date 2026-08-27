/* ==========================================================================
   MISSPAT TILES & INTERIORS — MAIN INTERACTIVITY & QUOTE CART
   ========================================================================== */

(function () {
  'use strict';

  class MissPatCart {
    constructor() {
      this.items = JSON.parse(localStorage.getItem('misspat_cart')) || JSON.parse(localStorage.getItem('misspat_quote_items')) || [];
      this.initUI();
      this.updateBadge();
    }

    initUI() {
      const quoteDrawerBtn = document.getElementById('openQuoteDrawerBtn');
      const closeQuoteBtn = document.getElementById('closeQuoteDrawerBtn');
      const overlay = document.getElementById('quoteDrawerOverlay');

      if (quoteDrawerBtn) {
        quoteDrawerBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.openDrawer();
        });
      }

      if (closeQuoteBtn) {
        closeQuoteBtn.addEventListener('click', () => this.closeDrawer());
      }

      if (overlay) {
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) this.closeDrawer();
        });
      }

      const sendWhatsappBtn = document.getElementById('sendWhatsappQuoteBtn');
      if (sendWhatsappBtn) {
        sendWhatsappBtn.addEventListener('click', () => this.sendWhatsAppQuote());
      }

      const printPdfBtn = document.getElementById('printPdfQuoteBtn');
      if (printPdfBtn) {
        printPdfBtn.addEventListener('click', () => this.printPdfQuote());
      }
    }

    openDrawer() {
      document.getElementById('quoteDrawerOverlay')?.classList.add('active');
      document.getElementById('quoteDrawer')?.classList.add('active');
      this.renderDrawerItems();
    }

    closeDrawer() {
      document.getElementById('quoteDrawerOverlay')?.classList.remove('active');
      document.getElementById('quoteDrawer')?.classList.remove('active');
    }

    addItem(product, qty = 1) {
      const existing = this.items.find(i => i.id === product.id);
      if (existing) {
        existing.qty += qty;
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          category: product.category || product.categoryName || '',
          price: product.price,
          unit: product.unit || 'pc',
          image: product.image,
          specs: product.specs || product.format || '',
          qty: qty
        });
      }

      this.save();
      this.updateBadge();
      this.showToast(`Added to quote: ${product.name}`);
      this.openDrawer();
    }

    removeItem(id) {
      this.items = this.items.filter(i => i.id !== id);
      this.save();
      this.updateBadge();
      this.renderDrawerItems();
    }

    updateQty(id, delta) {
      const item = this.items.find(i => i.id === id);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
          this.removeItem(id);
        } else {
          this.save();
          this.updateBadge();
          this.renderDrawerItems();
        }
      }
    }

    save() {
      localStorage.setItem('misspat_quote_items', JSON.stringify(this.items));
      localStorage.setItem('misspat_cart', JSON.stringify(this.items));
    }

    updateBadge() {
      const countEl = document.getElementById('headerQuoteCount');
      const totalQty = this.items.reduce((sum, item) => sum + item.qty, 0);
      if (countEl) {
        countEl.textContent = totalQty;
      }
    }

    getSubtotal() {
      return this.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    }

    renderDrawerItems() {
      const container = document.getElementById('quoteItemsContainer');
      const subtotalEl = document.getElementById('quoteSubtotalDisplay');
      if (!container) return;

      if (this.items.length === 0) {
        container.innerHTML = `
          <div style="text-align:center; padding:3rem 1rem; color:var(--color-text-muted);">
            <div style="font-size:2rem; margin-bottom:0.5rem;">📋</div>
            <div style="font-weight:700; font-family:var(--font-heading); font-size:1.1rem;">Your Quote List is Empty</div>
            <p style="font-size:0.85rem; margin-top:0.35rem;">Browse products below and click "Add to Quote" to get an instant itemized estimate.</p>
          </div>
        `;
        if (subtotalEl) subtotalEl.textContent = 'KES 0';
        return;
      }

      container.innerHTML = this.items.map(item => `
        <div class="quote-item-row">
          <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='assets/images/site/hero.jpg';">
          <div class="quote-item-details">
            <div class="quote-item-name">${item.name}</div>
            <div class="quote-item-price">KES ${item.price.toLocaleString()} / ${item.unit}</div>
            <div style="display:flex; align-items:center; gap:0.5rem; margin-top:0.35rem;">
              <button onclick="window.misspatCart.updateQty('${item.id}', -1)" style="border:1px solid var(--color-grout-light); padding:0.1rem 0.4rem; border-radius:2px; font-weight:700;">-</button>
              <span style="font-family:var(--font-mono); font-size:0.8rem; font-weight:600;">${item.qty}</span>
              <button onclick="window.misspatCart.updateQty('${item.id}', 1)" style="border:1px solid var(--color-grout-light); padding:0.1rem 0.4rem; border-radius:2px; font-weight:700;">+</button>
            </div>
          </div>
          <button onclick="window.misspatCart.removeItem('${item.id}')" style="color:#C53030; font-size:0.8rem; font-family:var(--font-mono); padding:0.25rem;">Remove</button>
        </div>
      `).join('');

      if (subtotalEl) {
        subtotalEl.textContent = `KES ${this.getSubtotal().toLocaleString()}`;
      }
    }

    sendWhatsAppQuote() {
      if (this.items.length === 0) {
        alert('Your quote list is empty! Add products first.');
        return;
      }

      let message = `Hello MissPat Tiles & Interiors (Kamakis, Eastern Bypass) 👋\n\n`;
      message += `I would like to confirm availability and an official price quote for the following items:\n\n`;

      this.items.forEach((item, index) => {
        message += `${index + 1}. *${item.name}*\n`;
        message += `   Qty: ${item.qty} ${item.unit} | Unit: KES ${item.price.toLocaleString()}\n`;
        message += `   Subtotal: KES ${(item.price * item.qty).toLocaleString()}\n\n`;
      });

      message += `*Estimated Total: KES ${this.getSubtotal().toLocaleString()}*\n\n`;
      message += `Please confirm stock at the Eastern Bypass showroom and delivery timeline. Thank you!`;

      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/254728047230?text=${encoded}`, '_blank');
    }

    printPdfQuote() {
      if (this.items.length === 0) {
        alert('Your quote list is empty.');
        return;
      }

      const quoteNum = 'MP-' + Math.floor(100000 + Math.random() * 900000);
      const today = new Date().toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' });
      const printWindow = window.open('', '_blank');

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>MissPat Proforma Quotation - ${quoteNum}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 2rem; color: #1F2421; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #3E4A47; padding-bottom: 1rem; margin-bottom: 1.5rem; }
            .brand { font-size: 1.5rem; font-weight: 800; }
            .brand span { color: #A6491F; }
            .meta { text-align: right; font-size: 0.85rem; color: #56615D; }
            table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; }
            th { text-align: left; background: #EEF0EE; padding: 0.6rem; font-size: 0.8rem; border-bottom: 1px solid #3E4A47; }
            td { padding: 0.65rem 0.6rem; border-bottom: 1px solid #E5E8E5; font-size: 0.85rem; }
            .total-box { margin-left: auto; width: 280px; background: #EEF0EE; padding: 1rem; border: 1px solid #3E4A47; margin-top: 1rem; }
            .total-row { display: flex; justify-content: space-between; font-weight: 700; font-size: 1.1rem; }
            .footer { margin-top: 2.5rem; text-align: center; font-size: 0.75rem; color: #7E8A86; border-top: 1px solid #E5E8E5; padding-top: 1rem; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="brand">MissPat <span>Tiles & Interiors</span></div>
              <div style="font-size:0.85rem; margin-top:0.25rem;">Eastern Bypass, Kamakis, Ruiru, Kenya</div>
              <div style="font-size:0.85rem;">Tel: +254 728 047 230 | sales@misspat.co.ke</div>
            </div>
            <div class="meta">
              <strong>PROFORMA QUOTATION</strong><br>
              Quote #: ${quoteNum}<br>
              Date: ${today}<br>
              Valid: 14 Days
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Item Description</th>
                <th>Format/Spec</th>
                <th>Qty</th>
                <th>Unit Price (KES)</th>
                <th>Subtotal (KES)</th>
              </tr>
            </thead>
            <tbody>
              ${this.items.map((item, idx) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td><strong>${item.name}</strong></td>
                  <td>${item.specs || '-'}</td>
                  <td>${item.qty} ${item.unit}</td>
                  <td>${item.price.toLocaleString()}</td>
                  <td>${(item.price * item.qty).toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="total-box">
            <div class="total-row">
              <span>Estimated Total:</span>
              <span>KES ${this.getSubtotal().toLocaleString()}</span>
            </div>
            <div style="font-size:0.75rem; color:#56615D; margin-top:0.5rem;">
              Payment via M-Pesa Buy Goods / Till or Bank Transfer prior to dispatch.
            </div>
          </div>

          <div class="footer">
            MissPat Tiles & Interiors • Showroom on Eastern Bypass, Kamakis, Ruiru • M-Pesa Till Available on Site
          </div>
          <script>window.onload = function() { window.print(); };</script>
        </body>
        </html>
      `);
      printWindow.document.close();
    }

    showToast(message) {
      let toast = document.getElementById('globalToastNotice');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'globalToastNotice';
        toast.className = 'toast-notice';
        document.body.appendChild(toast);
      }

      toast.textContent = message;
      toast.style.display = 'block';

      setTimeout(() => {
        toast.style.display = 'none';
      }, 3000);
    }
  }

  // Initialize Global Cart
  window.misspatCart = new MissPatCart();

  // Initialize Search & Filter Logic
  document.addEventListener('DOMContentLoaded', () => {
    // Search Autocomplete
    const searchInput = document.getElementById('headerSearchInput');
    const searchDropdown = document.getElementById('headerSearchDropdown');

    if (searchInput && searchDropdown && window.MISSPAT_PRODUCTS) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) {
          searchDropdown.classList.remove('active');
          return;
        }

        const matches = window.MISSPAT_PRODUCTS.filter(p => 
          p.name.toLowerCase().includes(query) ||
          p.categoryName.toLowerCase().includes(query) ||
          (p.sku && p.sku.toLowerCase().includes(query)) ||
          (p.format && p.format.toLowerCase().includes(query))
        ).slice(0, 6);

        if (matches.length > 0) {
          searchDropdown.innerHTML = matches.map(p => `
            <div class="search-item" onclick="window.misspatCart.addItem(${JSON.stringify(p).replace(/"/g, '&quot;')})">
              <img src="${p.image}" alt="${p.name}">
              <div>
                <div style="font-weight:700; font-size:0.85rem;">${p.name}</div>
                <div style="font-family:var(--font-mono); font-size:0.75rem; color:var(--color-accent);">KES ${p.price.toLocaleString()} / ${p.unit}</div>
              </div>
            </div>
          `).join('');
          searchDropdown.classList.add('active');
        } else {
          searchDropdown.classList.remove('active');
        }
      });

      document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
          searchDropdown.classList.remove('active');
        }
      });
    }

    // Catalog Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card[data-category]');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;

        productCards.forEach(card => {
          if (cat === 'all' || card.dataset.category === cat) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // 3D Consultation Form WhatsApp Action
    const consultForm = document.getElementById('consultationBookingForm');
    if (consultForm) {
      consultForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('consultName')?.value || '';
        const phone = document.getElementById('consultPhone')?.value || '';
        const project = document.getElementById('consultType')?.value || 'Living Room / House Tiling';
        const date = document.getElementById('consultDate')?.value || 'Soon';

        const text = `Hello MissPat Showroom (Kamakis, Ruiru) 👋\nI would like to book an In-Showroom 3D Consultation & Site Assessment:\n- Name: ${name}\n- Phone: ${phone}\n- Project Scope: ${project}\n- Preferred Date: ${date}`;
        window.open(`https://wa.me/254728047230?text=${encodeURIComponent(text)}`, '_blank');
        if (window.misspatCart) window.misspatCart.showToast('Thank you! Redirecting to WhatsApp to confirm your showroom visit.');
      });
    }
  });

  // Global instantiation
  window.misspatCart = new MissPatCart();
})();
