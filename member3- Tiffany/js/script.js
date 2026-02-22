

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
                return;
            }
            
            if (email && email.value.trim() === '') {
                alert('Please enter your email');
                return;
            }
            
            if (email && !email.value.includes('@')) {
                alert('Please enter a valid email');
                return;
            }
            
            if (message && message.value.trim() === '') {
                alert('Please enter your message');
                return;
            }
            
            alert('Thank you for your message, ' + name.value + '!');
            form.reset();
        });
    });
    
    // Update copyright year
    const year = new Date().getFullYear();
    document.querySelectorAll('footer p').forEach(p => {
        if (p.textContent.includes('©')) {
            p.innerHTML = p.innerHTML.replace(/\d{4}/, year);
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});