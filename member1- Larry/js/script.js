// script.js

// Form validation
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            if (name && name.value.trim() === '') {
                alert('Please enter your name');
                name.focus();
                return;
            }
            
            if (email && email.value.trim() === '') {
                alert('Please enter your email');
                email.focus();
                return;
            }
            
            if (email && !isValidEmail(email.value)) {
                alert('Please enter a valid email address');
                email.focus();
                return;
            }
            
            if (message && message.value.trim() === '') {
                alert('Please enter your message');
                message.focus();
                return;
            }
            
            alert('Thank you for your message! (Demo - no actual email sent)');
            form.reset();
        });
    });
    
    // Email validation
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Update copyright year automatically
    const yearElements = document.querySelectorAll('footer p');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(el => {
        if (el.textContent.includes('©')) {
            el.innerHTML = el.innerHTML.replace(/\d{4}/, currentYear);
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Mobile menu toggle (optional)
    // Add this if you want a hamburger menu on mobile
});