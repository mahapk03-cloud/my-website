// ==================== MOBILE MENU TOGGLE ====================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Toggle hamburger animation
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    }
});

// ==================== CONTACT FORM HANDLING ====================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!formData.name || !formData.phone || !formData.email || !formData.subject || !formData.message) {
            alert('Please fill in all required fields');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Validate phone format (basic)
        const phoneRegex = /^[0-9\-\+\s]{10,}$/;
        if (!phoneRegex.test(formData.phone)) {
            alert('Please enter a valid phone number');
            return;
        }

        // Display success message
        displaySuccessMessage('Thank you for contacting us! We will get back to you soon.', contactForm);

        // Log form data (in real scenario, this would be sent to a server)
        console.log('Form Data:', formData);

        // Reset form
        contactForm.reset();
    });
}

// ==================== NEWSLETTER FORM HANDLING ====================

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = newsletterForm.querySelector('.newsletter-input').value;

        if (!email) {
            alert('Please enter your email');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Display success message
        displaySuccessMessage('Thank you for subscribing to our newsletter!', newsletterForm);

        // Log subscription
        console.log('Newsletter Subscription:', { email });

        // Reset form
        newsletterForm.reset();
    });
}

// ==================== SUCCESS MESSAGE DISPLAY ====================

function displaySuccessMessage(message, formElement) {
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div style="
            background-color: #4caf50;
            color: white;
            padding: 15px 20px;
            border-radius: 6px;
            margin-bottom: 20px;
            animation: slideIn 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
        ">
            <span style="font-size: 20px;">✓</span>
            <span>${message}</span>
        </div>
    `;

    // Insert before form
    formElement.insertBefore(successDiv, formElement.firstChild);

    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// ==================== SMOOTH SCROLLING ====================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==================== ENQUIRE BUTTON FUNCTIONALITY ====================

const enquireButtons = document.querySelectorAll('.btn-small');
enquireButtons.forEach(button => {
    if (button.textContent === 'Enquire') {
        button.addEventListener('click', (e) => {
            const plantCard = button.closest('.plant-card');
            const plantName = plantCard.querySelector('h3').textContent;

            // Pre-fill contact form if on contact page
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                const messageField = document.getElementById('message');
                messageField.value = `I am interested in inquiring about: ${plantName}. Please provide more details and pricing information.`;
                const subjectField = document.getElementById('subject');
                subjectField.value = 'retail';
                
                // Smooth scroll to form
                contactForm.scrollIntoView({ behavior: 'smooth' });
                document.getElementById('name').focus();
            } else {
                // If not on contact page, redirect with plant info
                window.location.href = `contact.html?inquiry=${encodeURIComponent(plantName)}`;
            }
        });
    }
});

// Handle query parameters from plant inquiry
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const inquiry = urlParams.get('inquiry');

    if (inquiry) {
        const messageField = document.getElementById('message');
        if (messageField) {
            messageField.value = `I am interested in inquiring about: ${decodeURIComponent(inquiry)}. Please provide more details and pricing information.`;
        }
    }
});

// ==================== SCROLL REVEAL ANIMATION ====================

const revealElements = document.querySelectorAll(
    '.feature-card, .category-card, .plant-card, .why-card, .specialty-item, .stat-item'
);

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize reveal elements
revealElements.forEach(element => {
    element.style.opacity = '0.8';
    element.style.transform = 'translateY(10px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ==================== ACTIVE NAV LINK ON SCROLL ====================

window.addEventListener('scroll', () => {
    let current = '';

    // Check if we're on a page with sections
    const sections = document.querySelectorAll('[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== SEARCH PARAMETER HANDLER ====================

// Handle plant category links from home page
document.addEventListener('DOMContentLoaded', () => {
    // Get current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // If on plants page, scroll to category if specified
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');

    if (category && (currentPage === 'plants.html' || currentPage === '')) {
        const categoryElement = document.getElementById(category);
        if (categoryElement) {
            setTimeout(() => {
                categoryElement.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    }
});

// ==================== KEYBOARD ACCESSIBILITY ====================

// Allow tabbing through elements
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu on Escape
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    }
});

// ==================== UTILITY: SMOOTH FADE IN ON PAGE LOAD ====================

window.addEventListener('load', () => {
    // Add fade-in effect to page
    document.body.style.animation = 'fadeInUp 0.6s ease';
});

// ==================== FORM FIELD VALIDATION FEEDBACK ====================

const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');
formInputs.forEach(input => {
    input.addEventListener('invalid', (e) => {
        e.preventDefault();
        input.style.borderColor = '#f44336';
    });

    input.addEventListener('input', () => {
        if (input.value) {
            input.style.borderColor = '#4caf50';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
});

// ==================== CONSOLE MESSAGE ====================

console.log('%cWelcome to Peramuthan Nursery Garden 🌿', 'font-size: 18px; color: #1e5631; font-weight: bold;');
console.log('%cFor wholesale inquiries or custom orders, please contact us at: +91-9876543210', 'font-size: 14px; color: #2d7e4a;');
