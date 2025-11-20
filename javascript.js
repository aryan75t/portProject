// ========= Scroll section active link ========
let menuIcon = document.querySelector('#menu-icon')
let navbar = document.querySelector('.navbar')

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// ========= Scroll section active link ========
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            let activeLink = document.querySelector(`header nav a[href*="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });

    /* ========= sticky nav bar ========*/
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    // ========= remove toggle icon and navbar when click navbar link (scroll)========
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

    /* ========= scroll reveal ========*/
    ScrollReveal({
        //reset: true,
        distance: '80px',   
        duration: 2000,
        delay: 200,

    });

    ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
    ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
    ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
    ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });



    /* ========= typed js for multiple texts ========*/
    const typed = new Typed('.multiple-text', {
        strings: ['Frontend Developer!','Inquisitive!','travller!',],
        typeSpeed:100,
        backSpeed:100,  
        backDelay:1000,
        loop: true
    });

    /*====== contact  Add this script -->*/

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the page from refreshing
    alert('Your message has been sent successfully!');
    
    // Optional: reset form fields
    this.reset();
});

