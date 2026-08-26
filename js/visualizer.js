/* ==========================================================================
   MISSPAT INTERIOR DESIGN - 3D ROOM FINISHES VISUALIZER STUDIO
   ========================================================================== */

class RoomVisualizer {
  constructor() {
    this.rooms = {
      living: {
        name: "Luxury Living Room",
        image: "assets/images/misspat_hero_banner.jpg",
        defaultFloor: "#e2e8f0",
        defaultWall: "#f8fafc"
      },
      bathroom: {
        name: "Spa Bathroom Suite",
        image: "assets/images/misspat_bathroom_suite.jpg",
        defaultFloor: "#334155",
        defaultWall: "#1e293b"
      },
      kitchen: {
        name: "Gourmet Kitchen",
        image: "assets/images/misspat_kitchen_suite.jpg",
        defaultFloor: "#f1f5f9",
        defaultWall: "#ffffff"
      },
      wood: {
        name: "Scandinavian Suite",
        image: "assets/images/misspat_wood_flooring_suite.jpg",
        defaultFloor: "#d97706",
        defaultWall: "#f8fafc"
      }
    };

    this.currentRoom = 'living';
    this.selectedFloorFinish = '#f8fafc';
    this.selectedWallFinish = '#e2e8f0';
    this.pattern = 'grid';

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateVisualizer();
  }

  bindEvents() {
    const roomTabs = document.querySelectorAll('.room-tab');
    roomTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        roomTabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        this.currentRoom = e.target.dataset.room;
        this.updateVisualizer();
      });
    });

    const floorSwatches = document.querySelectorAll('.swatch-floor');
    floorSwatches.forEach(swatch => {
      swatch.addEventListener('click', (e) => {
        floorSwatches.forEach(s => s.classList.remove('active'));
        e.target.classList.add('active');
        this.selectedFloorFinish = e.target.dataset.color || '#ffffff';
        this.applyOverlayEffect();
      });
    });

    const wallSwatches = document.querySelectorAll('.swatch-wall');
    wallSwatches.forEach(swatch => {
      swatch.addEventListener('click', (e) => {
        wallSwatches.forEach(s => s.classList.remove('active'));
        e.target.classList.add('active');
        this.selectedWallFinish = e.target.dataset.color || '#ffffff';
        this.applyOverlayEffect();
      });
    });

    const applyRoomToCartBtn = document.getElementById('applyRoomToCartBtn');
    if (applyRoomToCartBtn) {
      applyRoomToCartBtn.addEventListener('click', () => this.applyRoomFinishesToCart());
    }
  }

  updateVisualizer() {
    const roomImg = document.getElementById('visualizerRoomImg');
    const roomTitle = document.getElementById('visualizerRoomTitle');
    const roomData = this.rooms[this.currentRoom];

    if (roomImg && roomData) {
      roomImg.style.opacity = 0.3;
      setTimeout(() => {
        roomImg.src = roomData.image;
        roomImg.style.opacity = 1;
        this.applyOverlayEffect();
      }, 200);
    }

    if (roomTitle && roomData) {
      roomTitle.textContent = roomData.name;
    }
  }

  applyOverlayEffect() {
    const canvas = document.getElementById('visualizerOverlayCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth || 800;
    const height = canvas.height = canvas.offsetHeight || 500;

    ctx.clearRect(0, 0, width, height);

    // Draw floor color tone layer
    ctx.fillStyle = this.selectedFloorFinish;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, height * 0.55, width, height * 0.45);

    // Draw simulated tile grid lines on floor area
    ctx.strokeStyle = '#ffffff';
    ctx.globalAlpha = 0.2;
    ctx.lineWidth = 1;

    const step = 40;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, height * 0.55);
      ctx.lineTo(x - 50, height);
      ctx.stroke();
    }

    for (let y = height * 0.55; y < height; y += 25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Update summary labels
    const visFloorLabel = document.getElementById('visFloorLabel');
    const visWallLabel = document.getElementById('visWallLabel');

    if (visFloorLabel) visFloorLabel.textContent = this.getFinishName(this.selectedFloorFinish);
    if (visWallLabel) visWallLabel.textContent = this.getFinishName(this.selectedWallFinish);
  }

  getFinishName(hex) {
    const names = {
      '#ffffff': 'Statuario White Marble',
      '#334155': 'Graphite Dark Grey Stone',
      '#d97706': 'Nordic Honey Oak Plank',
      '#1e293b': 'Nero Onyx Black Porcelain',
      '#e2e8f0': 'Calacatta Gold Gloss',
      '#f1f5f9': 'Carrara Silk Matte'
    };
    return names[hex] || 'Custom Studio Finish';
  }

  applyRoomFinishesToCart() {
    const floorItem = {
      id: 'vis-floor-' + Date.now(),
      name: `Visualizer Selected: ${this.getFinishName(this.selectedFloorFinish)} (60x60 cm)`,
      price: 2950,
      unit: 'm²',
      image: this.rooms[this.currentRoom].image,
      category: 'Floors',
      boxCoverage: 1.44
    };

    window.cartManager.addItem(floorItem, 10); // 10 boxes default (~14.4m2)
    window.cartManager.showToast("Applied 3D Studio room finishes to cart!");
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.roomVisualizer = new RoomVisualizer();
});
