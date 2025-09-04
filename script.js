// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.quick-card, .academic-card, .facility-card, .gallery-item, .step, .contact-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Form submission
document.querySelector('.inquiry-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Simple validation
    const requiredFields = this.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        // Show success message
        showNotification('Thank you for your inquiry! We will contact you soon.', 'success');
        this.reset();
    } else {
        showNotification('Please fill in all required fields.', 'error');
    }
});

// Notification system
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: #27ae60;' : 'background: #e74c3c;'}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Gallery lightbox effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        // Add lightbox functionality here
        showNotification('Gallery feature coming soon!', 'success');
    });
});

// Quick links functionality
document.querySelectorAll('.quick-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        
        if (href === '#notices') {
            showNoticesModal();
        } else if (href === '#results') {
            showResultsModal();
        } else if (href === '#events') {
            showEventsModal();
        } else {
            // Default scroll behavior
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Modal functions
function showNoticesModal() {
    const modal = createModal('Latest Notices', `
        <div class="notices-list">
            <div class="notice-item">
                <h4>Admission Open for 2024-25</h4>
                <p>Applications are now open for all classes. Last date: March 31, 2024</p>
                <span class="notice-date">March 1, 2024</span>
            </div>
            <div class="notice-item">
                <h4>Annual Sports Day</h4>
                <p>Annual Sports Day will be held on March 15, 2024. All parents are invited.</p>
                <span class="notice-date">February 28, 2024</span>
            </div>
            <div class="notice-item">
                <h4>Parent-Teacher Meeting</h4>
                <p>PTM scheduled for March 8, 2024 from 9 AM to 12 PM.</p>
                <span class="notice-date">February 25, 2024</span>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

function showResultsModal() {
    const modal = createModal('Academic Results', `
        <div class="results-section">
            <h4>Select Class to View Results:</h4>
            <div class="class-buttons">
                <button class="class-btn" onclick="showNotification('Results for Class X available in student portal', 'success')">Class X</button>
                <button class="class-btn" onclick="showNotification('Results for Class XII available in student portal', 'success')">Class XII</button>
                <button class="class-btn" onclick="showNotification('Internal assessment results available', 'success')">Internal Assessment</button>
            </div>
            <p style="margin-top: 20px; color: #666;">
                For detailed results, please login to the student portal or contact the school office.
            </p>
        </div>
    `);
    document.body.appendChild(modal);
}

function showEventsModal() {
    const modal = createModal('Upcoming Events', `
        <div class="events-list">
            <div class="event-item">
                <div class="event-date">
                    <span class="day">15</span>
                    <span class="month">MAR</span>
                </div>
                <div class="event-details">
                    <h4>Annual Sports Day</h4>
                    <p>Inter-house sports competition and prize distribution</p>
                </div>
            </div>
            <div class="event-item">
                <div class="event-date">
                    <span class="day">22</span>
                    <span class="month">MAR</span>
                </div>
                <div class="event-details">
                    <h4>Science Exhibition</h4>
                    <p>Student projects and innovative science displays</p>
                </div>
            </div>
            <div class="event-item">
                <div class="event-date">
                    <span class="day">30</span>
                    <span class="month">MAR</span>
                </div>
                <div class="event-details">
                    <h4>Cultural Program</h4>
                    <p>Annual cultural fest with performances and competitions</p>
                </div>
            </div>
        </div>
    `);
    document.body.appendChild(modal);
}

function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    const modalHeader = modal.querySelector('.modal-header');
    modalHeader.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 30px;
        border-bottom: 1px solid #eee;
    `;
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.style.cssText = `
        padding: 30px;
    `;
    
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #999;
    `;
    
    // Close modal functionality
    closeBtn.addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
    });
    
    // Animate modal
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    return modal;
}

function closeModal(modal) {
    modal.style.opacity = '0';
    modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// Add CSS for modal elements
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .notice-item, .event-item {
        padding: 20px;
        border: 1px solid #eee;
        border-radius: 10px;
        margin-bottom: 15px;
    }
    
    .notice-item h4, .event-item h4 {
        color: #2c3e50;
        margin-bottom: 10px;
    }
    
    .notice-date {
        color: #3498db;
        font-size: 0.9rem;
        font-weight: 500;
    }
    
    .event-item {
        display: flex;
        align-items: center;
        gap: 20px;
    }
    
    .event-date {
        background: #3498db;
        color: white;
        padding: 15px;
        border-radius: 10px;
        text-align: center;
        min-width: 80px;
    }
    
    .event-date .day {
        display: block;
        font-size: 1.5rem;
        font-weight: bold;
    }
    
    .event-date .month {
        display: block;
        font-size: 0.9rem;
    }
    
    .class-buttons {
        display: flex;
        gap: 15px;
        margin: 20px 0;
        flex-wrap: wrap;
    }
    
    .class-btn {
        padding: 10px 20px;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.3s ease;
    }
    
    .class-btn:hover {
        background: #2980b9;
    }
`;
document.head.appendChild(modalStyles);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Initialize scroll animations
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.style.animation = 'fadeInUp 1s ease 0.5s both';
    }
    
    // Add fadeInUp animation
    const fadeInUpStyle = document.createElement('style');
    fadeInUpStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(fadeInUpStyle);
});