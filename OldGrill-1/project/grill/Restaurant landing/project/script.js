// Menu data
const menuItems = [
    {
        name: "Grilled Tandoori Chicken",
        description: "Succulent chicken marinated in traditional spices, grilled to perfection in our tandoor oven.",
        price: "₹850",
        category: "non-vegetarian",
        tags: ["non-vegetarian", "signature"]
    },
    {
        name: "Paneer Tikka Masala",
        description: "Tender cottage cheese cubes in a rich, creamy tomato-based gravy with aromatic spices.",
        price: "₹650",
        category: "vegetarian",
        tags: ["vegetarian", "popular"]
    },
    {
        name: "Hyderabadi Biryani",
        description: "Aromatic basmati rice layered with tender mutton, cooked in traditional Hyderabadi style.",
        price: "₹950",
        category: "special",
        tags: ["non-vegetarian", "special", "signature"]
    },
    {
        name: "Dal Makhani",
        description: "Creamy black lentils slow-cooked overnight with butter, cream, and traditional spices.",
        price: "₹550",
        category: "vegetarian",
        tags: ["vegetarian"]
    },
    {
        name: "Grilled Fish Tikka",
        description: "Fresh fish fillets marinated in herbs and spices, grilled to perfection with mint chutney.",
        price: "₹750",
        category: "non-vegetarian",
        tags: ["non-vegetarian", "healthy"]
    },
    {
        name: "Stuffed Kulcha",
        description: "Soft, fluffy bread stuffed with spiced potatoes, served with chole and pickles.",
        price: "₹350",
        category: "vegetarian",
        tags: ["vegetarian"]
    },
    {
        name: "Lamb Seekh Kebab",
        description: "Minced lamb seasoned with aromatic spices, grilled on skewers in our tandoor.",
        price: "₹800",
        category: "special",
        tags: ["non-vegetarian", "special"]
    },
    {
        name: "Malai Kofta",
        description: "Soft paneer and potato dumplings in a rich, creamy cashew-based curry.",
        price: "₹600",
        category: "vegetarian",
        tags: ["vegetarian", "popular"]
    },
    {
        name: "Butter Chicken",
        description: "Tender chicken pieces in a creamy, mildly spiced tomato-based curry - a true classic.",
        price: "₹750",
        category: "non-vegetarian",
        tags: ["non-vegetarian", "popular"]
    },
    {
        name: "Veg Platter Special",
        description: "A combination of our finest vegetarian dishes including dal, sabzi, rice, and fresh naan.",
        price: "₹700",
        category: "special",
        tags: ["vegetarian", "special"]
    },
    {
        name: "Chicken Tikka",
        description: "Boneless chicken pieces marinated in yogurt and spices, grilled in tandoor.",
        price: "₹700",
        category: "non-vegetarian",
        tags: ["non-vegetarian"]
    },
    {
        name: "Palak Paneer",
        description: "Fresh cottage cheese cooked in a creamy spinach gravy with traditional spices.",
        price: "₹580",
        category: "vegetarian",
        tags: ["vegetarian", "healthy"]
    }
];

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const reservationForm = document.getElementById('reservationForm');
const confirmationModal = document.getElementById('confirmationModal');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    displayMenuItems(menuItems);
    initializeNavigation();
    initializeReservationForm();
    setMinDate();
});

// Display menu items
function displayMenuItems(items) {
    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <div class="menu-item-header">
                <h4>${item.name}</h4>
                <span class="menu-item-price">${item.price}</span>
            </div>
            <p>${item.description}</p>
            <div class="menu-item-tags">
                ${item.tags.map(tag => `<span class="menu-tag ${tag}">${tag.replace('-', ' ')}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

// Filter menu items
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        if (filter === 'all') {
            displayMenuItems(menuItems);
        } else {
            const filteredItems = menuItems.filter(item => item.category === filter);
            displayMenuItems(filteredItems);
        }
        
        // Animate menu items
        const menuItemsElements = document.querySelectorAll('.menu-item');
        menuItemsElements.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    });
});

// Navigation functionality
function initializeNavigation() {
    // Smooth scrolling for navigation links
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
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
            }
        });
    });

    // Mobile navigation toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(44, 44, 44, 0.98)';
        } else {
            navbar.style.background = 'rgba(44, 44, 44, 0.95)';
        }
    });
}

// Set minimum date for reservation
function setMinDate() {
    const dateInput = document.getElementById('date');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    
    dateInput.min = `${year}-${month}-${day}`;
}

// Initialize reservation form
function initializeReservationForm() {
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const reservationData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            guests: formData.get('guests'),
            date: formData.get('date'),
            time: formData.get('time'),
            occasion: formData.get('occasion'),
            message: formData.get('message')
        };
        
        // Validate form
        if (validateReservationForm(reservationData)) {
            // Generate booking code
            const bookingCode = generateBookingCode();
            
            // Show confirmation modal
            showConfirmationModal(reservationData, bookingCode);
            
            // Reset form
            this.reset();
            
            // Auto-close modal and redirect after 5 seconds
            setTimeout(() => {
                closeModal();
                // Smooth scroll to home
                document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
            }, 5000);
        }
    });
}

// Validate reservation form
function validateReservationForm(data) {
    // Check required fields
    const requiredFields = ['name', 'email', 'phone', 'guests', 'date', 'time'];
    
    for (let field of requiredFields) {
        if (!data[field]) {
            alert(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field.`);
            return false;
        }
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    // Validate phone number (basic check for Indian numbers)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(data.phone.replace(/\D/g, '').slice(-10))) {
        alert('Please enter a valid 10-digit phone number.');
        return false;
    }
    
    // Check if date is not in the past
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert('Please select a future date for your reservation.');
        return false;
    }
    
    return true;
}

// Generate unique booking code
function generateBookingCode() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    let code = 'OG'; // Oldgrill prefix
    
    // Add 2 random letters
    for (let i = 0; i < 2; i++) {
        code += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    
    // Add 4 random numbers
    for (let i = 0; i < 4; i++) {
        code += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    
    return code;
}

// Show confirmation modal
function showConfirmationModal(data, bookingCode) {
    const ticketDetails = document.getElementById('ticketDetails');
    const bookingCodeElement = document.getElementById('bookingCode');
    
    // Format date
    const date = new Date(data.date);
    const formattedDate = date.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Format time
    const timeStr = data.time;
    const [hours, minutes] = timeStr.split(':');
    const time = new Date();
    time.setHours(parseInt(hours), parseInt(minutes));
    const formattedTime = time.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    
    // Format occasion
    const occasionText = data.occasion ? 
        data.occasion.charAt(0).toUpperCase() + data.occasion.slice(1).replace('-', ' ') : 
        'Regular Dining';
    
    ticketDetails.innerHTML = `
        <div class="ticket-detail">
            <strong>Name:</strong>
            <span>${data.name}</span>
        </div>
        <div class="ticket-detail">
            <strong>Guests:</strong>
            <span>${data.guests} ${data.guests === '1' ? 'Person' : 'People'}</span>
        </div>
        <div class="ticket-detail">
            <strong>Date:</strong>
            <span>${formattedDate}</span>
        </div>
        <div class="ticket-detail">
            <strong>Time:</strong>
            <span>${formattedTime}</span>
        </div>
        <div class="ticket-detail">
            <strong>Occasion:</strong>
            <span>${occasionText}</span>
        </div>
        <div class="ticket-detail">
            <strong>Contact:</strong>
            <span>${data.phone}</span>
        </div>
    `;
    
    bookingCodeElement.textContent = bookingCode;
    confirmationModal.style.display = 'block';
    
    // Add animation class
    setTimeout(() => {
        confirmationModal.querySelector('.modal-content').style.animation = 'modalSlideIn 0.3s ease';
    }, 100);
}

// Close modal
function closeModal() {
    confirmationModal.style.display = 'none';
}

// Close modal when clicking outside
confirmationModal.addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && confirmationModal.style.display === 'block') {
        closeModal();
    }
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.menu-item, .gallery-item, .blog-card, .location-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll animations
window.addEventListener('scroll', animateOnScroll);

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // If image is already loaded
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
});

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);