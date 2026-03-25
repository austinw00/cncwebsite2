// ===== Product Data =====
const products = [
    {
        id: 'classic-chair',
        name: 'Classic Patio Chair',
        category: 'chairs',
        description: 'Our signature chair with timeless design and ultimate comfort.',
        price: 349,
        originalPrice: null,
        badge: 'Bestseller',
        icon: 'fa-chair'
    },
    {
        id: 'wide-chair',
        name: 'Wide Patio Chair',
        category: 'chairs',
        description: 'Extra-wide seat for maximum relaxation and comfort.',
        price: 399,
        originalPrice: null,
        badge: null,
        icon: 'fa-chair'
    },
    {
        id: 'rocker',
        name: 'Rocking Chair',
        category: 'chairs',
        description: 'Classic rocker design meets modern durability.',
        price: 449,
        originalPrice: 499,
        badge: 'Sale',
        icon: 'fa-chair'
    },
    {
        id: 'garden-bench',
        name: 'Garden Bench',
        category: 'benches',
        description: '5-foot bench perfect for porches and gardens.',
        price: 449,
        originalPrice: null,
        badge: null,
        icon: 'fa-couch'
    },
    {
        id: 'curved-bench',
        name: 'Curved Fire Pit Bench',
        category: 'benches',
        description: 'Curved design for gathering around fire pits.',
        price: 549,
        originalPrice: null,
        badge: 'New',
        icon: 'fa-couch'
    },
    {
        id: 'side-table',
        name: 'Side Table',
        category: 'tables',
        description: 'Perfect companion for your outdoor seating.',
        price: 179,
        originalPrice: null,
        badge: null,
        icon: 'fa-table'
    },
    {
        id: 'coffee-table',
        name: 'Coffee Table',
        category: 'tables',
        description: 'Low-profile table for outdoor living spaces.',
        price: 279,
        originalPrice: null,
        badge: null,
        icon: 'fa-table'
    },
    {
        id: 'dining-table',
        name: 'Dining Table',
        category: 'tables',
        description: '6-person outdoor dining table.',
        price: 699,
        originalPrice: 799,
        badge: 'Sale',
        icon: 'fa-table'
    },
    {
        id: 'patio-set',
        name: 'Classic Patio Set',
        category: 'sets',
        description: '2 patio chairs + side table combo.',
        price: 799,
        originalPrice: 877,
        badge: 'Bundle',
        icon: 'fa-umbrella-beach'
    },
    {
        id: 'conversation-set',
        name: 'Conversation Set',
        category: 'sets',
        description: '4 chairs + coffee table for gatherings.',
        price: 1599,
        originalPrice: 1795,
        badge: 'Bundle',
        icon: 'fa-umbrella-beach'
    },
    {
        id: 'cup-holder',
        name: 'Cup Holder Attachment',
        category: 'accessories',
        description: 'Add-on cup holder for any chair.',
        price: 29,
        originalPrice: null,
        badge: null,
        icon: 'fa-mug-hot'
    },
    {
        id: 'cushion-set',
        name: 'Weather-Resistant Cushion Set',
        category: 'accessories',
        description: 'Premium outdoor cushions for extra comfort.',
        price: 89,
        originalPrice: null,
        badge: null,
        icon: 'fa-cloud'
    }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartCount = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const productsGrid = document.getElementById('products-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const quickViewModal = document.getElementById('quick-view-modal');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCart();
    initScrollEffects();
    initCustomizer();
    initForms();
    initSmoothScroll();
});

// ===== Scroll Effects =====
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    });
}

// ===== Mobile Menu =====
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// ===== Product Rendering =====
function renderProducts(filter) {
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="openQuickView('${product.id}')" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, 1)" title="Add to Cart">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">
                        ${product.originalPrice ? `<span class="original">$${product.originalPrice}</span>` : ''}
                        $${product.price}
                    </span>
                    <button class="add-to-cart-btn" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Product Filters =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
    });
});

// ===== Quick View Modal =====
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-image">
            <i class="fas ${product.icon}"></i>
        </div>
        <div class="modal-info">
            <span class="modal-category">${product.category}</span>
            <h2 class="modal-name">${product.name}</h2>
            <div class="modal-price">
                ${product.originalPrice ? `<span style="font-size: 20px; color: #999; text-decoration: line-through; margin-right: 12px;">$${product.originalPrice}</span>` : ''}
                $${product.price}
            </div>
            <p class="modal-description">${product.description}</p>
            <div style="margin-bottom: 24px;">
                <p style="font-size: 14px; color: #666; margin-bottom: 16px;"><strong>Features:</strong></p>
                <ul style="font-size: 14px; color: #666; padding-left: 20px; list-style: disc;">
                    <li>Made from durable recycled polywood</li>
                    <li>Weather, UV, and fade resistant</li>
                    <li>Stainless steel hardware included</li>
                    <li>Custom CNC engraving available</li>
                    <li>20-year residential warranty</li>
                </ul>
            </div>
            <div style="display: flex; gap: 12px;">
                <button class="btn btn-primary" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, 1); closeModal();">
                    <i class="fas fa-cart-plus"></i>
                    Add to Cart
                </button>
                <a href="#customizer" class="btn btn-secondary" onclick="closeModal();">
                    <i class="fas fa-pen-fancy"></i>
                    Customize
                </a>
            </div>
        </div>
    `;

    quickViewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeModal();
});

// ===== Cart Functions =====
function addToCart(id, name, price, quantity) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id, name, price, quantity });
    }
    
    saveCart();
    updateCart();
    showToast(`${name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCart();
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }
    saveCart();
    updateCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartSubtotal.textContent = `$${totalPrice.toFixed(2)}`;
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
    } else {
        cartItems.style.display = 'block';
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
        
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas fa-chair"></i>
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-details">Custom engraving available</span>
                    <div class="cart-item-bottom">
                        <div class="cart-item-quantity">
                            <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="cart-item-qty">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
}

// ===== Cart Sidebar Toggle =====
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ===== Toast Notification =====
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== 3D Customizer =====
function initCustomizer() {
    const canvas = document.getElementById('customizer-canvas');
    const viewport = document.getElementById('customizer-viewport');
    
    if (!canvas || !viewport) return;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xE8E5E0);

    const camera = new THREE.PerspectiveCamera(45, viewport.clientWidth / viewport.clientHeight, 0.1, 1000);
    camera.position.set(3, 2, 5);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(viewport.clientWidth, viewport.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 7);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    // Ground plane
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xD4D0C8,
        roughness: 0.8
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    scene.add(ground);

    // Chair model (simplified geometric representation)
    let chairGroup = new THREE.Group();
    let currentColor = 0x5D4E37;
    
    function createChair() {
        // Clear existing chair
        while (chairGroup.children.length > 0) {
            chairGroup.remove(chairGroup.children[0]);
        }

        const material = new THREE.MeshStandardMaterial({
            color: currentColor,
            roughness: 0.7,
            metalness: 0.1
        });

        // Seat slats
        for (let i = 0; i < 5; i++) {
            const slat = new THREE.Mesh(
                new THREE.BoxGeometry(1.2, 0.08, 0.15),
                material
            );
            slat.position.set(0, 0, -0.3 + i * 0.15);
            slat.castShadow = true;
            slat.receiveShadow = true;
            chairGroup.add(slat);
        }

        // Backrest slats
        for (let i = 0; i < 5; i++) {
            const slat = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 1.4, 0.08),
                material
            );
            slat.position.set(-0.48 + i * 0.24, 0.7, -0.35);
            slat.rotation.x = -0.2;
            slat.castShadow = true;
            slat.receiveShadow = true;
            chairGroup.add(slat);
        }

        // Armrests
        [-0.65, 0.65].forEach(x => {
            const armrest = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 0.08, 0.8),
                material
            );
            armrest.position.set(x, 0.3, 0);
            armrest.castShadow = true;
            chairGroup.add(armrest);

            // Armrest support
            const support = new THREE.Mesh(
                new THREE.BoxGeometry(0.1, 0.4, 0.1),
                material
            );
            support.position.set(x, 0.1, 0.2);
            support.castShadow = true;
            chairGroup.add(support);
        });

        // Front legs
        [-0.5, 0.5].forEach(x => {
            const leg = new THREE.Mesh(
                new THREE.BoxGeometry(0.1, 0.5, 0.1),
                material
            );
            leg.position.set(x, -0.25, 0.3);
            leg.castShadow = true;
            chairGroup.add(leg);
        });

        // Back legs (angled)
        [-0.5, 0.5].forEach(x => {
            const leg = new THREE.Mesh(
                new THREE.BoxGeometry(0.1, 0.7, 0.1),
                material
            );
            leg.position.set(x, -0.1, -0.35);
            leg.rotation.x = 0.3;
            leg.castShadow = true;
            chairGroup.add(leg);
        });

        chairGroup.position.y = 0;
        scene.add(chairGroup);
    }

    createChair();

    // Store reference to imported model
    let importedModel = null;
    let isCustomModel = false;

    // ===== CAD Import Functionality =====
    const cadUploadArea = document.getElementById('cad-upload-area');
    const cadUpload = document.getElementById('cad-upload');
    const productType = document.getElementById('product-type');

    if (cadUploadArea && cadUpload) {
        cadUploadArea.addEventListener('click', () => {
            cadUpload.click();
        });

        cadUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            cadUploadArea.style.borderColor = '#5D4E37';
            cadUploadArea.style.background = '#F5F3F0';
        });

        cadUploadArea.addEventListener('dragleave', () => {
            cadUploadArea.style.borderColor = '';
            cadUploadArea.style.background = '';
        });

        cadUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            cadUploadArea.style.borderColor = '';
            cadUploadArea.style.background = '';
            const file = e.dataTransfer.files[0];
            if (file) handleCADImport(file);
        });

        cadUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) handleCADImport(file);
        });
    }

    function handleCADImport(file) {
        const fileName = file.name.toLowerCase();
        const reader = new FileReader();

        reader.onload = (e) => {
            const contents = e.target.result;

            // Clear existing model
            if (importedModel) {
                scene.remove(importedModel);
                importedModel = null;
            }
            while (chairGroup.children.length > 0) {
                chairGroup.remove(chairGroup.children[0]);
            }
            scene.remove(chairGroup);

            if (fileName.endsWith('.stl')) {
                loadSTL(contents);
            } else if (fileName.endsWith('.obj')) {
                loadOBJ(contents);
            }

            // Update UI
            cadUploadArea.innerHTML = `
                <i class="fas fa-check-circle" style="color: #22C55E;"></i>
                <span>${file.name}</span>
            `;
            productType.value = 'custom';
            isCustomModel = true;
            showToast('CAD model imported successfully!');
        };

        if (fileName.endsWith('.stl')) {
            reader.readAsArrayBuffer(file);
        } else {
            reader.readAsText(file);
        }
    }

    function loadSTL(contents) {
        const loader = new THREE.STLLoader();
        const geometry = loader.parse(contents);
        
        // Center and scale the geometry
        geometry.computeBoundingBox();
        const box = geometry.boundingBox;
        const center = new THREE.Vector3();
        box.getCenter(center);
        geometry.translate(-center.x, -center.y, -center.z);
        
        // Scale to fit viewport
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxDim;
        geometry.scale(scale, scale, scale);

        const material = new THREE.MeshStandardMaterial({
            color: currentColor,
            roughness: 0.7,
            metalness: 0.1
        });

        importedModel = new THREE.Mesh(geometry, material);
        importedModel.castShadow = true;
        importedModel.receiveShadow = true;
        importedModel.position.y = 0.5;
        scene.add(importedModel);
    }

    function loadOBJ(contents) {
        const loader = new THREE.OBJLoader();
        importedModel = loader.parse(contents);
        
        // Center and scale
        const box = new THREE.Box3().setFromObject(importedModel);
        const center = new THREE.Vector3();
        box.getCenter(center);
        importedModel.position.sub(center);
        
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxDim;
        importedModel.scale.set(scale, scale, scale);

        // Apply material
        importedModel.traverse((child) => {
            if (child.isMesh) {
                child.material = new THREE.MeshStandardMaterial({
                    color: currentColor,
                    roughness: 0.7,
                    metalness: 0.1
                });
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });

        importedModel.position.y = 0.5;
        scene.add(importedModel);
    }

    // ===== Export Functionality =====
    document.getElementById('export-stl')?.addEventListener('click', () => {
        exportSTL();
    });

    document.getElementById('export-dxf')?.addEventListener('click', () => {
        exportDXF();
    });

    document.getElementById('export-svg')?.addEventListener('click', () => {
        exportSVG();
    });

    function exportSTL() {
        const exporter = new THREE.STLExporter();
        const modelToExport = importedModel || chairGroup;
        
        if (!modelToExport || (modelToExport.children && modelToExport.children.length === 0)) {
            showToast('No model to export!');
            return;
        }

        const result = exporter.parse(modelToExport, { binary: true });
        const blob = new Blob([result], { type: 'application/octet-stream' });
        downloadFile(blob, 'poppers-furniture.stl');
        showToast('STL exported successfully!');
    }

    function exportDXF() {
        // Generate DXF file (2D cut paths for CNC)
        const modelToExport = importedModel || chairGroup;
        
        // Create a simple DXF with cut outlines
        let dxfContent = '0\nSECTION\n2\nENTITIES\n';
        
        // Get bounding box for simple rectangle outline
        const box = new THREE.Box3().setFromObject(modelToExport);
        const size = new THREE.Vector3();
        box.getSize(size);
        
        // Scale for real-world dimensions (assuming model is in meters, output in inches)
        const scaleFactor = 39.37; // meters to inches
        const width = size.x * scaleFactor;
        const height = size.z * scaleFactor;
        
        // Add rectangle outline
        dxfContent += `0\nLINE\n8\n0\n10\n0\n20\n0\n11\n${width}\n21\n0\n`;
        dxfContent += `0\nLINE\n8\n0\n10\n${width}\n20\n0\n11\n${width}\n21\n${height}\n`;
        dxfContent += `0\nLINE\n8\n0\n10\n${width}\n20\n${height}\n11\n0\n21\n${height}\n`;
        dxfContent += `0\nLINE\n8\n0\n10\n0\n20\n${height}\n11\n0\n21\n0\n`;
        
        dxfContent += '0\nENDSEC\n0\nEOF\n';
        
        const blob = new Blob([dxfContent], { type: 'application/dxf' });
        downloadFile(blob, 'poppers-furniture.dxf');
        showToast('DXF exported for CNC!');
    }

    function exportSVG() {
        // Generate SVG cut paths
        const modelToExport = importedModel || chairGroup;
        const box = new THREE.Box3().setFromObject(modelToExport);
        const size = new THREE.Vector3();
        box.getSize(size);
        
        // Scale for display (inches * 10 for better visibility)
        const scaleFactor = 393.7;
        const width = size.x * scaleFactor;
        const height = size.z * scaleFactor;
        const padding = 20;
        
        let svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width + padding * 2}" height="${height + padding * 2}" viewBox="0 0 ${width + padding * 2} ${height + padding * 2}">
  <g stroke="#000" stroke-width="1" fill="none">
    <!-- Main outline -->
    <rect x="${padding}" y="${padding}" width="${width}" height="${height}" />
    
    <!-- Example cut lines - these would be generated from actual geometry -->
    <line x1="${padding}" y1="${padding + height/2}" x2="${padding + width}" y2="${padding + height/2}" stroke-dasharray="5,5" />
    <line x1="${padding + width/2}" y1="${padding}" x2="${padding + width/2}" y2="${padding + height}" stroke-dasharray="5,5" />
  </g>
  
  <!-- Dimensions -->
  <text x="${padding + width/2}" y="${padding - 5}" text-anchor="middle" font-size="12">${(size.x * 39.37).toFixed(2)}"</text>
  <text x="${padding + width + 15}" y="${padding + height/2}" text-anchor="start" font-size="12">${(size.z * 39.37).toFixed(2)}"</text>
</svg>`;
        
        const blob = new Blob([svgContent], { type: 'image/svg+xml' });
        downloadFile(blob, 'poppers-furniture.svg');
        showToast('SVG exported for CNC!');
    }

    function downloadFile(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Update color for imported models too
    function updateModelColor(color) {
        currentColor = color;
        if (importedModel) {
            importedModel.traverse((child) => {
                if (child.isMesh) {
                    child.material.color.setHex(color);
                }
            });
        } else {
            createChair();
        }
    }

    // Mouse controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotationY = 0;
    let rotationX = 0;
    let zoom = 5;

    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        
        rotationY += deltaX * 0.01;
        rotationX += deltaY * 0.01;
        rotationX = Math.max(-0.5, Math.min(0.5, rotationX));
        
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.position.y = 2 + rotationX * 3;
        camera.lookAt(0, 0.5, 0);
        
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });

    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
    });

    previousMousePosition = { x: 0, y: 0 };
    canvas.addEventListener('mouseenter', (e) => {
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Zoom with scroll
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        zoom += e.deltaY * 0.01;
        zoom = Math.max(3, Math.min(10, zoom));
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.lookAt(0, 0.5, 0);
    });

    // Touch controls
    let touchStartX = 0;
    let touchStartY = 0;

    canvas.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const deltaX = e.touches[0].clientX - touchStartX;
        const deltaY = e.touches[0].clientY - touchStartY;
        
        rotationY += deltaX * 0.01;
        rotationX += deltaY * 0.005;
        rotationX = Math.max(-0.5, Math.min(0.5, rotationX));
        
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.position.y = 2 + rotationX * 3;
        camera.lookAt(0, 0.5, 0);
        
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });

    // Viewport controls
    document.getElementById('rotate-left').addEventListener('click', () => {
        rotationY -= 0.5;
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.lookAt(0, 0.5, 0);
    });

    document.getElementById('rotate-right').addEventListener('click', () => {
        rotationY += 0.5;
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.lookAt(0, 0.5, 0);
    });

    document.getElementById('zoom-in').addEventListener('click', () => {
        zoom = Math.max(3, zoom - 1);
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.lookAt(0, 0.5, 0);
    });

    document.getElementById('zoom-out').addEventListener('click', () => {
        zoom = Math.min(10, zoom + 1);
        camera.position.x = zoom * Math.sin(rotationY);
        camera.position.z = zoom * Math.cos(rotationY);
        camera.lookAt(0, 0.5, 0);
    });

    document.getElementById('reset-view').addEventListener('click', () => {
        rotationY = 0;
        rotationX = 0;
        zoom = 5;
        camera.position.set(3, 2, 5);
        camera.lookAt(0, 0.5, 0);
    });

    // Color selection
    const colorOptions = document.querySelectorAll('.color-swatch');
    colorOptions.forEach(swatch => {
        swatch.addEventListener('click', () => {
            colorOptions.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            const newColor = parseInt(swatch.dataset.color.replace('#', '0x'));
            updateModelColor(newColor);
        });
    });

    // Size selection
    const sizeButtons = document.querySelectorAll('.size-btn');
    const sizePrice = document.getElementById('size-price');
    const totalPrice = document.getElementById('total-price');
    const basePrice = document.getElementById('base-price');
    let currentSizeUpgrade = 50;
    
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const scale = btn.dataset.size === 'standard' ? 0.85 : 
                          btn.dataset.size === 'large' ? 1 : 1.15;
            
            // Scale both default and imported models
            if (importedModel) {
                importedModel.scale.set(scale, scale, scale);
            } else {
                chairGroup.scale.set(scale, scale, scale);
            }
            
            currentSizeUpgrade = btn.dataset.size === 'standard' ? 0 : 
                                 btn.dataset.size === 'large' ? 50 : 100;
            sizePrice.textContent = `$${currentSizeUpgrade}.00`;
            updateTotalPrice();
        });
    });

    // Engraving text updates
    const engravingText = document.getElementById('engraving-text');
    const engravingPrice = document.getElementById('engraving-price');
    let currentEngravingPrice = 0;

    engravingText.addEventListener('input', () => {
        const text = engravingText.value.trim();
        currentEngravingPrice = text.length > 0 ? 35 : 0;
        engravingPrice.textContent = `$${currentEngravingPrice}.00`;
        updateTotalPrice();
    });

    function updateTotalPrice() {
        const base = 349;
        const total = base + currentSizeUpgrade + currentEngravingPrice;
        totalPrice.textContent = `$${total}.00`;
    }

    // Add custom to cart
    document.getElementById('add-custom-to-cart').addEventListener('click', () => {
        const productType = document.getElementById('product-type').value;
        const size = document.querySelector('.size-btn.active').dataset.size;
        const color = document.querySelector('.color-swatch.active').title;
        const engraving = engravingText.value.trim();
        
        const base = 349;
        const total = base + currentSizeUpgrade + currentEngravingPrice;
        
        const customName = `Custom ${productType.charAt(0).toUpperCase() + productType.slice(1)} - ${color} (${size})${engraving ? ' + Engraving' : ''}`;
        
        addToCart(`custom-${Date.now()}`, customName, total, 1);
    });

    // File upload
    const uploadArea = document.getElementById('upload-area');
    const designUpload = document.getElementById('design-upload');

    uploadArea.addEventListener('click', () => {
        designUpload.click();
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#5D4E37';
        uploadArea.style.background = '#F5F3F0';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '';
        uploadArea.style.background = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '';
        uploadArea.style.background = '';
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleDesignUpload(file);
        }
    });

    designUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleDesignUpload(file);
        }
    });

    function handleDesignUpload(file) {
        uploadArea.innerHTML = `
            <i class="fas fa-check-circle" style="color: #22C55E;"></i>
            <span>${file.name}</span>
        `;
        currentEngravingPrice = 50;
        engravingPrice.textContent = `$${currentEngravingPrice}.00`;
        updateTotalPrice();
    }

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        renderer.render(scene, camera);
    }
    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = viewport.clientWidth / viewport.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(viewport.clientWidth, viewport.clientHeight);
    });
}

// ===== Forms =====
function initForms() {
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thank you! We\'ll be in touch soon.');
            contactForm.reset();
        });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thanks for subscribing!');
            newsletterForm.reset();
        });
    }
}

// ===== Checkout =====
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    showToast('Redirecting to checkout...');
    // In a real app, this would redirect to checkout
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCart();
        closeModal();
    }
});
