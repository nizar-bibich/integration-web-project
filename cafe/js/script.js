// Cart functionality
let cart = [];
let cartCount = 0;

// DOM Elements
const cartIcon = document.querySelector('.cart-icon');
const cartModal = document.getElementById('cart');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const totalAmount = document.querySelector('.total-amount');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Initialize the site
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    initializeHamburgerMenu();
    initializeScrollAnimations();
    initializeContactForm();
    initializeTestimonialSlider();
    initializeReservationForm();
});

// Cart Functions
function initializeCart() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });

    // Cart modal events
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartModal);
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });

    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', checkout);
}

function addToCart(e) {
    const button = e.target;
    const product = button.dataset.product;
    const price = parseFloat(button.dataset.price);

    // Check if product already in cart
    const existingItem = cart.find(item => item.product === product);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ product, price, quantity: 1 });
    }

    cartCount++;
    updateCartDisplay();
    showNotification(`${product} ajouté au panier!`);
}

function updateCartDisplay() {
    // Update cart count
    document.querySelector('.cart-count').textContent = cartCount;

    // Update cart modal
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div>
                <strong>${item.product}</strong><br>
                ${item.quantity}x ${item.price.toFixed(2)} DT = ${itemTotal.toFixed(2)} DT
            </div>
            <button onclick="removeFromCart(${index})">Supprimer</button>
        `;
        cartItems.appendChild(cartItem);
    });

    totalAmount.textContent = total.toFixed(2);
}

function removeFromCart(index) {
    const item = cart[index];
    cartCount -= item.quantity;
    cart.splice(index, 1);
    updateCartDisplay();
}

function openCart() {
    cartModal.classList.add('open');
    document.body.classList.add('modal-open');
}

function closeCartModal() {
    cartModal.classList.remove('open');
    document.body.classList.remove('modal-open');
}

// Reservation Modal Functions
const reservationModal = document.getElementById('reservation-modal');
const closeReservation = document.querySelector('.close-reservation');

function openReservationModal() {
    reservationModal.classList.add('open');
    document.body.classList.add('modal-open');
}

function closeReservationModal() {
    reservationModal.classList.remove('open');
    document.body.classList.remove('modal-open');
}

function initializeReservationForm() {
    // Close reservation modal events
    closeReservation.addEventListener('click', closeReservationModal);
    window.addEventListener('click', (e) => {
        if (e.target === reservationModal) {
            closeReservationModal();
        }
    });

    // Handle reservation form submission
    const reservationForm = document.getElementById('reservation-form');
    reservationForm.addEventListener('submit', handleReservationSubmit);
}

function handleReservationSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Validate required fields
    if (!data.name || !data.phone || !data.date || !data.time || !data.guests) {
        showNotification('Veuillez remplir tous les champs obligatoires.');
        return;
    }

    // Process the reservation (in a real app, this would send to a server)
    const reservationDetails = `
        Réservation confirmée pour ${data.name}
        Date: ${data.date} à ${data.time}
        Nombre de personnes: ${data.guests}
        Téléphone: ${data.phone}
    `.trim();

    showNotification('Réservation confirmée avec succès! Nous vous attendons.');

    // Clear cart after successful reservation
    cart = [];
    cartCount = 0;
    updateCartDisplay();

    // Close reservation modal
    closeReservationModal();

    // Reset form
    e.target.reset();
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Votre panier est vide!');
        return;
    }

    // Close cart modal and open reservation modal
    closeCartModal();
    openReservationModal();
}

// Hamburger Menu
function initializeHamburgerMenu() {
    hamburger.addEventListener('click', toggleMenu);
}

function toggleMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Contact Form
function initializeContactForm() {
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Simulate form submission
    showNotification('Message envoyé avec succès! Nous vous répondrons bientôt.');
    e.target.reset();
}

// Testimonial Slider
function initializeTestimonialSlider() {
    const testimonials = [
        {
            text: "Un endroit merveilleux ! Le café est délicieux et l'ambiance est chaleureuse. J'adore leur engagement écologique.",
            author: "Marie D."
        },
        {
            text: "Le meilleur café de la ville ! Leurs pâtisseries sont incroyables et le service est impeccable.",
            author: "Ahmed K."
        },
        {
            text: "Enfin un café qui respecte l'environnement ! Je recommande vivement leurs produits bio.",
            author: "Sophie L."
        }
    ];

    let currentTestimonial = 0;
    const testimonialText = document.querySelector('.testimonial-text');
    const testimonialAuthor = document.querySelector('.testimonial-author');

    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonialText.textContent = `"${testimonials[currentTestimonial].text}"`;
        testimonialAuthor.textContent = `- ${testimonials[currentTestimonial].author}`;
    }, 5000);

    // Add navigation dots
    const testimonialContainer = document.querySelector('.testimonial-container');
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'testimonial-dots';
    dotsContainer.style.cssText = 'display: flex; justify-content: center; gap: 10px; margin-top: 20px;';

    testimonials.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.style.cssText = 'width: 10px; height: 10px; border-radius: 50%; background-color: #ddd; cursor: pointer; transition: background-color 0.3s;';
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            updateTestimonial();
        });
        dotsContainer.appendChild(dot);
    });

    testimonialContainer.appendChild(dotsContainer);
    updateTestimonial();

    function updateTestimonial() {
        testimonialText.textContent = `"${testimonials[currentTestimonial].text}"`;
        testimonialAuthor.textContent = `- ${testimonials[currentTestimonial].author}`;

        // Update dots
        const dots = dotsContainer.querySelectorAll('span');
        dots.forEach((dot, index) => {
            dot.style.backgroundColor = index === currentTestimonial ? '#7CB342' : '#ddd';
        });
    }
}

// Notification System
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #7CB342;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1001;
        font-weight: bold;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Close mobile menu if open
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});
