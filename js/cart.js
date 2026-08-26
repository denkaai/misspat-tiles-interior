/* ==========================================================================
   MISSPAT INTERIOR DESIGN - CART & QUOTATION MODULE
   ========================================================================== */

class CartManager {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('misspat_cart')) || [];
    this.wishlist = JSON.parse(localStorage.getItem('misspat_wishlist')) || [];
    this.initEventListeners();
    this.updateCartUI();
    this.updateWishlistUI();
  }

  initEventListeners() {
    // Cart drawer toggle
    const cartTrigger = document.getElementById('cartTrigger');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartOverlay = document.getElementById('cartDrawerOverlay');

    if (cartTrigger) {
      cartTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        this.openCart();
      });
    }

    if (closeCartBtn) {
      closeCartBtn.addEventListener('click', () => this.closeCart());
    }

    if (cartOverlay) {
      cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) this.closeCart();
      });
    }

    // Checkout / Quote Buttons
    const whatsappQuoteBtn = document.getElementById('whatsappQuoteBtn');
    const downloadPdfQuoteBtn = document.getElementById('downloadPdfQuoteBtn');

    if (whatsappQuoteBtn) {
      whatsappQuoteBtn.addEventListener('click', () => this.sendWhatsAppQuote());
    }

    if (downloadPdfQuoteBtn) {
      downloadPdfQuoteBtn.addEventListener('click', () => this.generatePdfQuote());
    }
  }

  openCart() {
    document.getElementById('cartDrawerOverlay')?.classList.add('active');
    document.getElementById('cartDrawer')?.classList.add('active');
  }

  closeCart() {
    document.getElementById('cartDrawerOverlay')?.classList.remove('active');
    document.getElementById('cartDrawer')?.classList.remove('active');
  }

  addItem(product, qty = 1, coverageM2 = null) {
    const existingIndex = this.cart.findIndex(item => item.id === product.id);
    
    if (existingIndex > -1) {
      this.cart[existingIndex].qty += qty;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image: product.image,
        category: product.category,
        qty: qty,
        boxCoverage: product.boxCoverage || 1.44
      });
    }

    this.saveCart();
    this.updateCartUI();
    this.openCart();
    this.showToast(`Added "${product.name}" to cart`);
  }

  removeItem(id) {
    this.cart = this.cart.filter(item => item.id !== id);
    this.saveCart();
    this.updateCartUI();
  }

  updateQty(id, delta) {
    const item = this.cart.find(item => item.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        this.removeItem(id);
      } else {
        this.saveCart();
        this.updateCartUI();
      }
    }
  }

  saveCart() {
    localStorage.setItem('misspat_cart', JSON.stringify(this.cart));
  }

  toggleWishlist(product) {
    const index = this.wishlist.findIndex(item => item.id === product.id);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      this.showToast(`Removed from Favorites`);
    } else {
      this.wishlist.push(product);
      this.showToast(`Added to Favorites`);
    }
    localStorage.setItem('misspat_wishlist', JSON.stringify(this.wishlist));
    this.updateWishlistUI();
  }

  updateWishlistUI() {
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
      wishlistCount.textContent = this.wishlist.length;
    }
  }

  calculateSubtotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.qty), 0);
  }

  updateCartUI() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSubtotal = document.getElementById('cartSubtotal');
    
    const totalQty = this.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountElements.forEach(el => el.textContent = totalQty);

    if (!cartItemsContainer) return;

    if (this.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <i class="ri-shopping-bag-line" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
          <p style="font-family: var(--font-heading); font-weight: 700;">Your Cart is Empty</p>
          <p style="font-size: 0.85rem;">Browse MissPat catalog to request tiles, sanitaryware & decor quotes.</p>
        </div>
      `;
      if (cartSubtotal) cartSubtotal.textContent = `KES 0`;
      return;
    }

    cartItemsContainer.innerHTML = this.cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb" onerror="this.onerror=null; this.src='assets/images/site/hero.jpg';">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">KES ${item.price.toLocaleString()} <span style="font-size:0.75rem; color:var(--text-muted); font-weight:400;">/${item.unit}</span></div>
          <div class="cart-qty-control">
            <button class="qty-btn" onclick="window.cartManager.updateQty('${item.id}', -1)">-</button>
            <span style="font-size: 0.9rem; font-weight: 700;">${item.qty} ${item.unit === 'm²' ? 'boxes' : 'pcs'}</span>
            <button class="qty-btn" onclick="window.cartManager.updateQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <button onclick="window.cartManager.removeItem('${item.id}')" style="color: var(--ctm-red); font-size: 1.1rem; padding: 0.25rem;">
          <i class="ri-delete-bin-line"></i>
        </button>
      </div>
    `).join('');

    const subtotal = this.calculateSubtotal();
    if (cartSubtotal) {
      cartSubtotal.textContent = `KES ${subtotal.toLocaleString()}`;
    }
  }

  sendWhatsAppQuote() {
    if (this.cart.length === 0) {
      alert("Your cart is empty! Add products first.");
      return;
    }

    let msg = `Hello MissPat Interior Design! 🏛️✨\nI would like to request an instant quotation for the following items:\n\n`;
    
    this.cart.forEach((item, index) => {
      msg += `${index + 1}. *${item.name}*\n   Qty: ${item.qty} (${item.unit === 'm²' ? item.qty + ' boxes / ~' + (item.qty * item.boxCoverage).toFixed(2) + 'm²' : item.qty + ' pcs'})\n   Price: KES ${(item.price * item.qty).toLocaleString()}\n\n`;
    });

    const subtotal = this.calculateSubtotal();
    msg += `*Estimated Total: KES ${subtotal.toLocaleString()}*\n\nPlease confirm availability and delivery timeframe to Nairobi/Kenya. Thank you!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/254728047230?text=${encoded}`, '_blank');
  }

  generatePdfQuote() {
    if (this.cart.length === 0) {
      alert("Your cart is empty! Add products to generate a quote.");
      return;
    }

    const printWindow = window.open('', '_blank');
    const subtotal = this.calculateSubtotal();
    const dateStr = new Date().toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' });
    const quoteNo = 'MP-QT' + Math.floor(100000 + Math.random() * 900000);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Proforma Quotation - ${quoteNo}</title>
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #0f172a; padding: 2rem; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #d97706; padding-bottom: 1.5rem; margin-bottom: 2rem; }
          .logo { font-size: 1.8rem; font-weight: bold; color: #0f172a; }
          .logo span { color: #d97706; }
          .meta { font-size: 0.9rem; text-align: right; color: #64748b; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 2rem; }
          th { background-color: #f1f5f9; text-align: left; padding: 0.75rem; border-bottom: 2px solid #cbd5e1; font-size: 0.85rem; }
          td { padding: 0.75rem; border-bottom: 1px solid #e2e8f0; font-size: 0.9rem; }
          .total-box { margin-left: auto; width: 300px; background-color: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0; }
          .total-row { display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1rem; color: #0f172a; }
          .footer { margin-top: 3rem; text-align: center; font-size: 0.8rem; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 1rem; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">MissPat <span>Interior Design</span></div>
          <div class="meta">
            <strong>OFFICIAL QUOTATION</strong><br>
            Quote #: ${quoteNo}<br>
            Date: ${dateStr}<br>
            Valid for: 14 Days
          </div>
        </div>
        <p style="font-size:0.9rem; margin-bottom: 1.5rem;">
          <strong>Prepared For:</strong> Valued Client<br>
          <strong>Showroom:</strong> MissPat Interiors & Finishes Hub, Ngong Road, Nairobi
        </p>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Item Description</th>
              <th>Unit</th>
              <th>Qty</th>
              <th>Unit Price (KES)</th>
              <th>Subtotal (KES)</th>
            </tr>
          </thead>
          <tbody>
            ${this.cart.map((item, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><strong>${item.name}</strong><br><small style="color:#64748b;">${item.category}</small></td>
                <td>${item.unit}</td>
                <td>${item.qty}</td>
                <td>${item.price.toLocaleString()}</td>
                <td>${(item.price * item.qty).toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="total-box">
          <div class="total-row">
            <span>Estimated Total:</span>
            <span>KES ${subtotal.toLocaleString()}</span>
          </div>
          <p style="font-size:0.75rem; color:#64748b; margin-top:0.5rem; margin-bottom:0;">
            Includes 16% VAT where applicable. Freight & installation calculated upon site survey.
          </p>
        </div>
        <div class="footer">
          MissPat Interior Design & Finishes • www.misspat.co.ke • Call: +254 728 047 230 • CTM Partner Showroom
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `);
  }

  showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
}

window.cartManager = new CartManager();
