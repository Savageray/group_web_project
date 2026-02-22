// script.js - Ryan Jesse Wanyonyi Portfolio

document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== FORM VALIDATION ====================
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            const subject = document.getElementById('subject');
            
            if (name && name.value.trim() === '') {
                alert('Please enter your name');
                name.focus();
                return;
            }
            
            if (email && email.value.trim() === '') {
                alert('Please enter your email address');
                email.focus();
                return;
            }
            
            if (email && !isValidEmail(email.value)) {
                alert('Please enter a valid email address');
                email.focus();
                return;
            }
            
            if (subject && subject.value.trim() === '') {
                alert('Please enter a subject');
                subject.focus();
                return;
            }
            
            if (message && message.value.trim() === '') {
                alert('Please enter your message');
                message.focus();
                return;
            }
            
            alert('Thank you for your message, ' + name.value + '! I will get back to you soon.');
            form.reset();
        });
    });
    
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
    
    // ==================== CONSOLE WELCOME ====================
    console.log('Welcome to Ryan Jesse Wanyonyi\'s Portfolio!');
    console.log('Student: Ryan Jesse Wanyonyi | Reg: CIT-221-041/2024 | Multimedia University');
    
    // ==================== IMAGE ERROR HANDLING ====================
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/250x250?text=Ryan+Jesse';
        });
    });
});

function printResume() {
    window.print();
}