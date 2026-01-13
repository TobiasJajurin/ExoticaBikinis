// Productos del inventario
const productos = [
    {
        id: 1,
        nombre: "Bikini Tropical Paradise",
        descripcion: "Diseño exclusivo con estampado tropical vibrante. Perfecto para destacar en la playa.",
        precio: 12500,
        imagen: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 2,
        nombre: "Bikini Minimalist Elegance",
        descripcion: "Líneas limpias y elegantes. Diseño minimalista que nunca pasa de moda.",
        precio: 11200,
        imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Beige"],
        talles: ["S", "M", "L"]
    },
    {
        id: 3,
        nombre: "Bikini Sunset Dreams",
        descripcion: "Colores cálidos que evocan atardeceres. Ideal para sesiones de fotos únicas.",
        precio: 13800,
        imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 4,
        nombre: "Bikini Ocean Breeze",
        descripcion: "Tonos azules que reflejan el mar. Comodidad y estilo en un solo diseño.",
        precio: 12000,
        imagen: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 5,
        nombre: "Bikini Golden Hour",
        descripcion: "Brillo dorado que captura la luz perfecta. Diseño exclusivo y sofisticado.",
        precio: 14500,
        imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 6,
        nombre: "Bikini Floral Fantasy",
        descripcion: "Estampado floral delicado. Feminidad y elegancia en cada detalle.",
        precio: 13200,
        imagen: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 7,
        nombre: "Bikini Classic Black",
        descripcion: "El clásico que nunca falla. Negro elegante para todas las ocasiones.",
        precio: 11000,
        imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 8,
        nombre: "Bikini Coral Reef",
        descripcion: "Color coral vibrante. Perfecto para destacar con estilo único.",
        precio: 12800,
        imagen: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 9,
        nombre: "Bikini White Sands",
        descripcion: "Blanco puro y elegante. Minimalismo y sofisticación en un solo diseño.",
        precio: 11500,
        imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 10,
        nombre: "Bikini Midnight Blue",
        descripcion: "Azul profundo que evoca la noche. Misterio y elegancia combinados.",
        precio: 13000,
        imagen: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 11,
        nombre: "Bikini Pink Paradise",
        descripcion: "Rosa suave y femenino. Diseño delicado para ocasiones especiales.",
        precio: 12200,
        imagen: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022",
        colores: ["Negro", "Blanco", "Rosa", "Azul", "Verde"],
        talles: ["S", "M", "L", "XL"]
    },
    {
        id: 12,
        nombre: "Bikini Emerald Coast",
        descripcion: "Verde esmeralda exclusivo. Color único que refleja tu personalidad.",
        precio: 14000,
        imagen: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&q=80",
        instagram: "https://instagram.com/exoticabikinis",
        whatsapp: "https://wa.me/541132350022"
    }
];

// Formatear precio
function formatPrice(price) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0
    }).format(price);
}

// Carrito de compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Guardar carrito en localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Actualizar contador del carrito
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    if (totalItems > 0) {
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
}

// Abrir modal de producto
function openProductModal(productId) {
    const producto = productos.find(p => p.id === productId);
    if (!producto) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('productModalBody');
    
    let colorOptions = '';
    producto.colores.forEach((color, index) => {
        colorOptions += `
            <button class="color-option" data-color="${color}" onclick="selectColor('${color}')">
                ${color}
            </button>
        `;
    });

    let sizeOptions = '';
    producto.talles.forEach((talle) => {
        sizeOptions += `
            <button class="size-option" data-size="${talle}" onclick="selectSize('${talle}')">
                ${talle}
            </button>
        `;
    });

    modalBody.innerHTML = `
        <div class="modal-product-image">
            <img src="${producto.imagen}" alt="${producto.nombre}">
        </div>
        <div class="modal-product-info">
            <h2 class="modal-product-name">${producto.nombre}</h2>
            <p class="modal-product-description">${producto.descripcion}</p>
            <div class="modal-product-price">${formatPrice(producto.precio)}</div>
            
            <div class="modal-options">
                <div class="modal-option-group">
                    <label class="modal-label">Color</label>
                    <div class="color-options">
                        ${colorOptions}
                    </div>
                    <span class="selected-info" id="selectedColor"></span>
                </div>
                
                <div class="modal-option-group">
                    <label class="modal-label">Talle</label>
                    <div class="size-options">
                        ${sizeOptions}
                    </div>
                    <span class="selected-info" id="selectedSize"></span>
                </div>
            </div>
            
            <button class="btn btn-primary btn-full" id="addToCartFromModal" onclick="addToCartFromModal(${producto.id})" disabled>
                Agregar al Carrito
            </button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset selections
    window.selectedColor = null;
    window.selectedSize = null;
    window.currentProductId = productId;
}

// Seleccionar color
function selectColor(color) {
    window.selectedColor = color;
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.target.classList.add('selected');
    document.getElementById('selectedColor').textContent = `Color seleccionado: ${color}`;
    checkCanAddToCart();
}

// Seleccionar talle
function selectSize(size) {
    window.selectedSize = size;
    document.querySelectorAll('.size-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.target.classList.add('selected');
    document.getElementById('selectedSize').textContent = `Talle seleccionado: ${size}`;
    checkCanAddToCart();
}

// Verificar si se puede agregar al carrito
function checkCanAddToCart() {
    const addBtn = document.getElementById('addToCartFromModal');
    if (window.selectedColor && window.selectedSize) {
        addBtn.disabled = false;
    } else {
        addBtn.disabled = true;
    }
}

// Agregar producto al carrito desde el modal
function addToCartFromModal(productId) {
    if (!window.selectedColor || !window.selectedSize) {
        alert('Por favor selecciona color y talle');
        return;
    }

    const producto = productos.find(p => p.id === productId);
    if (!producto) return;

    cart.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        color: window.selectedColor,
        talle: window.selectedSize,
        quantity: 1
    });
    
    saveCart();
    showCartNotification();
    closeProductModal();
}

// Cerrar modal de producto
function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    window.selectedColor = null;
    window.selectedSize = null;
}

// Agregar producto al carrito (función antigua mantenida por compatibilidad)
function addToCart(productId) {
    openProductModal(productId);
}

// Mostrar notificación de producto agregado
function showCartNotification() {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = '✓ Producto agregado al carrito';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Cargar productos en el grid
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    productos.forEach((producto, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3 class="product-name">${producto.nombre}</h3>
                <p class="product-description">${producto.descripcion}</p>
                <div class="product-price">${formatPrice(producto.precio)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="openProductModal(${producto.id})">Seleccionar Opciones</button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Renderizar items del carrito
function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Tu carrito está vacío</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map((item, index) => {
        const producto = productos.find(p => p.id === item.id);
        return `
            <div class="cart-item">
                <img src="${item.imagen}" alt="${item.nombre}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.nombre}</div>
                    ${item.color ? `<div class="cart-item-detail">Color: ${item.color}</div>` : ''}
                    ${item.talle ? `<div class="cart-item-detail">Talle: ${item.talle}</div>` : ''}
                    <div class="cart-item-price">${formatPrice(item.precio)} x ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">&times;</button>
            </div>
        `;
    }).join('');
    
    updateCartTotal();
}

// Remover producto del carrito
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCartItems();
}

// Actualizar total del carrito
function updateCartTotal() {
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
}

// Abrir carrito
function openCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCartItems();
}

// Cerrar carrito
function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Finalizar compra
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    // Crear mensaje para WhatsApp
    let message = 'Hola! Me interesa finalizar mi compra:%0A%0A';
    message += 'Productos:%0A';
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.nombre}`;
        if (item.color) message += ` - Color: ${item.color}`;
        if (item.talle) message += ` - Talle: ${item.talle}`;
        message += ` - ${item.quantity} unidad(es) - ${formatPrice(item.precio * item.quantity)}%0A`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
    message += `%0ATotal: ${formatPrice(total)}%0A%0A`;
    message += 'Por favor, confirmar disponibilidad y método de pago.';
    
    // Redirigir a WhatsApp
    const whatsappUrl = `https://wa.me/541132350022?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Intersection Observer para animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar elementos para animaciones
function observeElements() {
    const elementsToObserve = document.querySelectorAll(
        '.feature-card, .product-card, .section-header, .about-image, .about-text, .contact-info, .contact-form'
    );
    
    elementsToObserve.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scroll para enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.12)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.7)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.08)';
        }
        
        lastScroll = currentScroll;
    });
}

// Formulario de contacto
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = `Hola! Me interesa contactarme con ustedes.%0A%0A` +
        `Nombre: ${formData.name}%0A` +
        `Email: ${formData.email}%0A` +
        `Teléfono: ${formData.phone}%0A` +
        `Mensaje: ${formData.message}`;
    
    // Redirigir a WhatsApp
    window.open(`https://wa.me/541132350022?text=${whatsappMessage}`, '_blank');
    
    // Mostrar mensaje de confirmación
    alert('¡Gracias por tu mensaje! Te redirigiremos a WhatsApp para completar el contacto.');
    
    // Resetear formulario
    contactForm.reset();
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const menuOverlay = document.getElementById('menuOverlay');

function openMenu() {
    const scrollY = window.scrollY;
    navMenu.classList.add('active');
    hamburger.classList.add('active');
    if (menuOverlay) menuOverlay.classList.add('active');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    const scrollY = document.body.style.top;
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('active');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
    }
}

if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Cerrar menú al hacer click en el overlay
    if (menuOverlay) {
        menuOverlay.addEventListener('click', () => {
            closeMenu();
        });
    }

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target) &&
            !menuOverlay.contains(e.target)) {
            closeMenu();
        }
    });
}

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        if (menuOverlay) {
            menuOverlay.classList.remove('active');
        }
        const scrollY = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        if (scrollY) {
            window.scrollTo(0, parseInt(scrollY || '0') * -1);
        }
    });
});

// Parallax effect para hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Efecto de hover mejorado en productos
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    observeElements();
    updateCartCount();
    
    // Agregar efecto de parallax suave a las imágenes de productos
    const productImages = document.querySelectorAll('.product-image');
    productImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
});

// Agregar efecto de typing en el título (opcional, más avanzado)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Lazy loading para imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Agregar efecto de cursor personalizado (opcional)
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Animación de números en estadísticas
function animateNumbers() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateNumber = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target + '+';
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateNumber();
                    observer.unobserve(stat);
                }
            });
        });
        
        observer.observe(stat);
    });
}

// Inicializar animación de números cuando se carga la página
window.addEventListener('load', () => {
    setTimeout(animateNumbers, 500);
});

// Event listeners para el carrito
document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.getElementById('cartIcon');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', openCart);
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Hacer funciones globales para los onclick
    window.addToCart = addToCart;
    window.addToCartFromModal = addToCartFromModal;
    window.removeFromCart = removeFromCart;
    window.openCart = openCart;
    window.closeCart = closeCart;
    window.checkout = checkout;
    window.openProductModal = openProductModal;
    window.closeProductModal = closeProductModal;
    window.selectColor = selectColor;
    window.selectSize = selectSize;
    
    // Event listeners para el modal
    const productModalClose = document.getElementById('productModalClose');
    const productModalOverlay = document.getElementById('productModalOverlay');
    
    if (productModalClose) {
        productModalClose.addEventListener('click', closeProductModal);
    }
    
    if (productModalOverlay) {
        productModalOverlay.addEventListener('click', closeProductModal);
    }
});
