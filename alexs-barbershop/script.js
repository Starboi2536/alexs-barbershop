/* ========================================
   ALEX'S BARBER SHOP - INTERACTIVE FEATURES
   ======================================== */

// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // 1. SET MINIMUM DATE FOR BOOKING
    // ========================================
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    // ========================================
    // 2. SMOOTH SCROLL FOR NAVIGATION LINKS
    // ========================================
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // 3. BOOKING FORM SUBMISSION
    // ========================================
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const bookingData = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            service: formData.get('service'),
            date: formData.get('date'),
            time: formData.get('time'),
            notes: formData.get('notes')
        };
        
        // Log booking data (for testing)
        console.log('Booking Request:', bookingData);
        
        // Show success message
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Optional: Send booking via WhatsApp
        sendToWhatsApp(bookingData);
        
        // Reset form
        this.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    });

    // ========================================
    // 4. SEND BOOKING TO WHATSAPP
    // ========================================
    function sendToWhatsApp(data) {
        const message = `*New Booking Request*%0A%0A` +
                       ` Name: ${data.name}%0A` +
                       ` Phone: ${data.phone}%0A` +
                       ` Email: ${data.email || 'Not provided'}%0A` +
                       ` Service: ${data.service}%0A` +
                       ` Date: ${data.date}%0A` +
                       ` Time: ${data.time}%0A` +
                       ` Notes: ${data.notes || 'None'}`;
        
        const whatsappNumber = '27846954519';
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
        
        // Uncomment the line below to auto-open WhatsApp
         window.open(whatsappURL, '_blank');
        
        // For now, just log the URL
        console.log('WhatsApp URL:', whatsappURL);
    }

    // ========================================
    // 5. SCROLL ANIMATIONS (Fade in elements)
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-category, .gallery-item, .contact-card, .booking-form');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ========================================
    // 6. NAVBAR BACKGROUND ON SCROLL
    // ========================================
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(15, 15, 15, 0.98)';
            nav.style.boxShadow = '0 4px 30px rgba(59, 130, 246, 0.3)';
        } else {
            nav.style.background = 'rgba(15, 15, 15, 0.95)';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        }
    });

    // ========================================
    // 7. FORM VALIDATION ENHANCEMENT
    // ========================================
    const phoneInput = document.getElementById('phone');
    
    phoneInput.addEventListener('input', function(e) {
        // Remove non-numeric characters
        let value = e.target.value.replace(/\D/g, '');
        
        // Format as South African number
        if (value.length > 0 && value[0] !== '0') {
            value = '0' + value;
        }
        
        e.target.value = value;
    });

    // ========================================
    // 8. GALLERY IMAGE CLICK (Placeholder)
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add your image lightbox functionality here
            console.log('Gallery item clicked');
            // You can add a modal/lightbox to show full images
        });
    });

    // ========================================
    // 9. LOADING ANIMATION
    // ========================================
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    console.log('🎉 Alex\'s Barber Shop website loaded successfully!');
});

// ========================================
// 10. CUSTOM CONSOLE MESSAGE
// ========================================
console.log('%cAlex\'s Barber Shop', 'color: #3b82f6; font-size: 24px; font-weight: bold;');
console.log('%cTrusted Since 1982', 'color: #ef4444; font-size: 16px;');
console.log('%cWebsite by Alex\'s Barber Shop', 'color: #10b981; font-size: 12px;');