/* ==========================================================================
   MISSPAT TILES & INTERIORS — TILE COST & QUANTITY CALCULATOR
   Pure Vanilla JavaScript — Fast, specific, and accurate
   ========================================================================== */

(function () {
  'use strict';

  function initTileCalculator() {
    const calcLength = document.getElementById('calcLength');
    const calcWidth = document.getElementById('calcWidth');
    const calcDirectArea = document.getElementById('calcDirectArea');
    const calcTileSize = document.getElementById('calcTileSize');
    const calcUnitPrice = document.getElementById('calcUnitPrice');
    const calcWastage = document.getElementById('calcWastage');
    const calcAddWastageCheck = document.getElementById('calcAddWastageCheck');

    if (!calcLength || !calcWidth || !calcUnitPrice) return;

    function calculate() {
      let length = parseFloat(calcLength.value) || 0;
      let width = parseFloat(calcWidth.value) || 0;
      let directArea = parseFloat(calcDirectArea ? calcDirectArea.value : 0) || 0;

      let netArea = 0;
      if (directArea > 0) {
        netArea = directArea;
      } else {
        netArea = length * width;
      }

      // Tile & Box parameters
      const sizeSpec = calcTileSize ? calcTileSize.value : '60x60';
      let boxCoverage = 1.44; // Default for 60x60 & 60x120

      if (sizeSpec === '20x120') {
        boxCoverage = 1.20;
      } else if (sizeSpec === 'subway') {
        boxCoverage = 1.00;
      } else if (sizeSpec === '30x60') {
        boxCoverage = 1.44;
      }

      // Wastage percentage
      let wastePercent = 0;
      if (calcAddWastageCheck && calcAddWastageCheck.checked) {
        wastePercent = parseFloat(calcWastage.value) || 10;
      }

      const grossArea = netArea * (1 + wastePercent / 100);
      const boxesNeeded = grossArea > 0 ? Math.ceil(grossArea / boxCoverage) : 0;
      const actualAreaPurchased = boxesNeeded * boxCoverage;

      // Price per m2 and cost
      const pricePerM2 = parseFloat(calcUnitPrice.value) || 2800;
      const totalTileCost = actualAreaPurchased * pricePerM2;

      // Adhesive & Grout estimation
      // 1 bag (20kg) covers approx 4.0 m2
      const adhesiveBags = grossArea > 0 ? Math.ceil(grossArea / 4.0) : 0;
      const adhesiveCost = adhesiveBags * 950; // KES 950/bag

      // 1 bag (5kg grout) covers approx 15 m2
      const groutBags = grossArea > 0 ? Math.ceil(grossArea / 15.0) : 0;
      const groutCost = groutBags * 450; // KES 450/bag

      const estimatedTotal = totalTileCost + adhesiveCost + groutCost;

      // Update UI displays
      const resNetArea = document.getElementById('calcResNetArea');
      const resGrossArea = document.getElementById('calcResGrossArea');
      const resBoxes = document.getElementById('calcResBoxes');
      const resTileCost = document.getElementById('calcResTileCost');
      const resAdhesive = document.getElementById('calcResAdhesive');
      const resGrout = document.getElementById('calcResGrout');
      const resTotalCost = document.getElementById('calcResTotalCost');

      if (resNetArea) resNetArea.textContent = `${netArea.toFixed(2)} m²`;
      if (resGrossArea) resGrossArea.textContent = `${grossArea.toFixed(2)} m² (inc. ${wastePercent}% waste)`;
      if (resBoxes) resBoxes.textContent = `${boxesNeeded} Boxes (~${actualAreaPurchased.toFixed(2)} m²)`;
      if (resTileCost) resTileCost.textContent = `KES ${Math.round(totalTileCost).toLocaleString()}`;
      if (resAdhesive) resAdhesive.textContent = `${adhesiveBags} Bags (20kg)`;
      if (resGrout) resGrout.textContent = `${groutBags} Bags (5kg)`;
      if (resTotalCost) resTotalCost.textContent = `KES ${Math.round(estimatedTotal).toLocaleString()}`;

      window.currentCalculatedOrder = {
        name: `Custom Room Tile Order (${sizeSpec} cm)`,
        boxes: boxesNeeded,
        m2: actualAreaPurchased,
        pricePerM2: pricePerM2,
        adhesiveBags: adhesiveBags,
        groutBags: groutBags,
        totalCost: Math.round(estimatedTotal)
      };
    }

    // Attach listeners
    [calcLength, calcWidth, calcDirectArea, calcTileSize, calcUnitPrice, calcWastage].forEach(input => {
      if (input) {
        input.addEventListener('input', calculate);
        input.addEventListener('change', calculate);
      }
    });

    if (calcAddWastageCheck) {
      calcAddWastageCheck.addEventListener('change', calculate);
    }

    // Add Calculated Order to Quote
    const addCalcBtn = document.getElementById('addCalcOrderToQuoteBtn');
    if (addCalcBtn) {
      addCalcBtn.addEventListener('click', function () {
        if (!window.currentCalculatedOrder || window.currentCalculatedOrder.boxes <= 0) {
          alert('Please enter your room dimensions first.');
          return;
        }
        if (window.misspatCart) {
          window.misspatCart.addItem({
            id: 'custom-calc-order-' + Date.now(),
            name: window.currentCalculatedOrder.name,
            category: 'Floor Tiles',
            price: Math.round(window.currentCalculatedOrder.totalCost),
            unit: 'project',
            image: 'assets/images/floortiles/Krion Polished Porcelain Floor Tile.jpg',
            specs: `${window.currentCalculatedOrder.boxes} Boxes (~${window.currentCalculatedOrder.m2.toFixed(2)}m²) + ${window.currentCalculatedOrder.adhesiveBags} bags adhesive + ${window.currentCalculatedOrder.groutBags} bags grout`
          });
        }
      });
    }

    calculate();
  }

  document.addEventListener('DOMContentLoaded', initTileCalculator);
})();
