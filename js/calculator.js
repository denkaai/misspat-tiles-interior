/* ==========================================================================
   MISSPAT INTERIOR DESIGN - TILE & MATERIAL CALCULATOR MODULE
   ========================================================================== */

class TileCalculator {
  constructor() {
    this.initEventListeners();
    this.calculate();
  }

  initEventListeners() {
    const inputs = ['calcWidth', 'calcLength', 'calcTileSize', 'calcWaste', 'calcUnitPrice'];
    inputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.calculate());
        el.addEventListener('change', () => this.calculate());
      }
    });

    const addCalcToCartBtn = document.getElementById('addCalcToCartBtn');
    if (addCalcToCartBtn) {
      addCalcToCartBtn.addEventListener('click', () => this.addCalculatedToCart());
    }
  }

  calculate() {
    const width = parseFloat(document.getElementById('calcWidth')?.value) || 0;
    const length = parseFloat(document.getElementById('calcLength')?.value) || 0;
    const tileSizeSpec = document.getElementById('calcTileSize')?.value || '60x60';
    const wastePercent = parseFloat(document.getElementById('calcWaste')?.value) || 10;
    const unitPrice = parseFloat(document.getElementById('calcUnitPrice')?.value) || 2800;

    // Determine tile parameters
    let tileM2 = 0.36; // 60x60 cm
    let boxM2 = 1.44;  // 4 tiles/box = 1.44m2

    if (tileSizeSpec === '60x120') {
      tileM2 = 0.72;
      boxM2 = 1.44;
    } else if (tileSizeSpec === '30x60') {
      tileM2 = 0.18;
      boxM2 = 1.44;
    } else if (tileSizeSpec === '20x120') {
      tileM2 = 0.24;
      boxM2 = 1.20;
    }

    const netArea = width * length;
    const grossArea = netArea * (1 + wastePercent / 100);

    const boxesNeeded = Math.ceil(grossArea / boxM2);
    const totalM2Purchased = boxesNeeded * boxM2;
    const totalTileCost = boxesNeeded * unitPrice;

    // Adhesive bags (1 bag = 20kg covers ~4m2)
    const adhesiveBags = Math.ceil(grossArea / 4);
    const adhesiveCost = adhesiveBags * 850; // KES 850 / bag

    // Grout bags (1 bag = 5kg covers ~15m2)
    const groutBags = Math.ceil(grossArea / 15);
    const groutCost = groutBags * 450; // KES 450 / bag

    const totalProjectCost = totalTileCost + adhesiveCost + groutCost;

    // Render results
    const calcAreaRes = document.getElementById('calcAreaRes');
    const calcBoxesRes = document.getElementById('calcBoxesRes');
    const calcAdhesiveRes = document.getElementById('calcAdhesiveRes');
    const calcGroutRes = document.getElementById('calcGroutRes');
    const calcTotalCostRes = document.getElementById('calcTotalCostRes');

    if (calcAreaRes) calcAreaRes.textContent = `${netArea.toFixed(2)} m² (${grossArea.toFixed(2)} m² inc. waste)`;
    if (calcBoxesRes) calcBoxesRes.textContent = `${boxesNeeded} Boxes (~${totalM2Purchased.toFixed(2)} m²)`;
    if (calcAdhesiveRes) calcAdhesiveRes.textContent = `${adhesiveBags} Bags (20kg CTM High Grip)`;
    if (calcGroutRes) calcGroutRes.textContent = `${groutBags} Bags (5kg Waterproof)`;
    if (calcTotalCostRes) calcTotalCostRes.textContent = `KES ${totalProjectCost.toLocaleString()}`;

    this.currentCalculation = {
      name: `Tile Order (${tileSizeSpec} cm)`,
      boxes: boxesNeeded,
      boxM2: boxM2,
      pricePerBox: unitPrice,
      totalCost: totalProjectCost
    };
  }

  addCalculatedToCart() {
    if (!this.currentCalculation || this.currentCalculation.boxes <= 0) {
      alert("Please enter valid room dimensions first!");
      return;
    }

    const calcProduct = {
      id: 'calc-custom-' + Date.now(),
      name: `Custom Room Tile Order (${document.getElementById('calcTileSize')?.value} cm)`,
      price: parseFloat(document.getElementById('calcUnitPrice')?.value) || 2800,
      unit: 'box',
      image: 'assets/images/misspat_hero_banner.jpg',
      category: 'Floors',
      boxCoverage: this.currentCalculation.boxM2
    };

    window.cartManager.addItem(calcProduct, this.currentCalculation.boxes);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.tileCalculator = new TileCalculator();
});
