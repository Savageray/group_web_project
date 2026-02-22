// script.js - John Aaron Maina Portfolio

document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== FORM VALIDATION ====================
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            const subject = document.getElementById('subject');
            
            // Validate name
            if (name && name.value.trim() === '') {
                alert('Please enter your name');
                name.focus();
                return;
            }
            
            // Validate email
            if (email && email.value.trim() === '') {
                alert('Please enter your email address');
                email.focus();
                return;
            }
            
            if (email && !isValidEmail(email.value)) {
                alert('Please enter a valid email address (e.g., name@example.com)');
                email.focus();
                return;
            }
            
            // Validate subject (if exists)
            if (subject && subject.value.trim() === '') {
                alert('Please enter a subject');
                subject.focus();
                return;
            }
            
            // Validate message
            if (message && message.value.trim() === '') {
                alert('Please enter your message');
                message.focus();
                return;
            }
            
            // If all validation passes
            alert('Thank you for your message, ' + name.value + '! I will get back to you soon.');
            
            // Optional: Clear form
            form.reset();
        });
    });
    
    // Email validation helper function
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // ==================== AUTO-UPDATE COPYRIGHT YEAR ====================
    const footerParagraphs = document.querySelectorAll('footer p');
    const currentYear = new Date().getFullYear();
    
    footerParagraphs.forEach(p => {
        if (p.textContent.includes('©')) {
            p.innerHTML = p.innerHTML.replace(/\d{4}/g, currentYear);
        }
    });
    
    // ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ==================== HIGHLIGHT ACTIVE NAVIGATION LINK ====================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.style.borderBottomColor = '#ffd700';
            link.style.color = '#ffd700';
        }
    });
    
    // ==================== CONSOLE WELCOME MESSAGE ====================
    console.log('Welcome to John Aaron Maina\'s Portfolio!');
    console.log('Student: John Aaron Maina | Reg: CIT-221-046/2024 | Multimedia University');
    
    // ==================== IMAGE ERROR HANDLING ====================
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.log('Image failed to load:', this.alt);
            // Set a default placeholder
            this.src = 'https://via.placeholder.com/250x250?text=Profile+Photo';
        });
    });
    
    // ==================== FORM INPUT CHARACTER COUNTER ====================
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        // Create counter element
        const counter = document.createElement('small');
        counter.style.display = 'block';
        counter.style.textAlign = 'right';
        counter.style.color = '#666';
        counter.style.marginTop = '5px';
        
        const maxLength = 500;
        textarea.setAttribute('maxlength', maxLength);
        
        function updateCounter() {
            const remaining = maxLength - textarea.value.length;
            counter.textContent = `${remaining} characters remaining`;
            
            if (remaining < 50) {
                counter.style.color = '#e74c3c';
            } else {
                counter.style.color = '#666';
            }
        }
        
        // Insert counter after textarea
        textarea.parentNode.insertBefore(counter, textarea.nextSibling);
        
        // Initial update
        updateCounter();
        
        // Update on input
        textarea.addEventListener('input', updateCounter);
    });
    
    // ==================== TABLE ROW HOVER EFFECT ====================
    const tableRows = document.querySelectorAll('tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f7ff';
            this.style.transition = 'background-color 0.3s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
    
});

// ==================== PRINT FUNCTION (for resume) ====================
function printResume() {
    window.print();
}