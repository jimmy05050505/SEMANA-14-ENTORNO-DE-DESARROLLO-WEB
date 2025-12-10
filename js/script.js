document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('show');
});


let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = (n + totalSlides) % totalSlides;
    slides[currentSlide].classList.add('active');
}

document.querySelector('.prev').addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

document.querySelector('.next').addEventListener('click', () => {
    showSlide(currentSlide + 1);
});


setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);


window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.grid-item, .card, .product-card');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        if (elementPosition < windowHeight - 100) {
            element.classList.add('animated');
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.grid-item, .card, .product-card');
    elements.forEach((element, index) => {
        element.style.transitionDelay = `${index * 0.1}s`;
    });
});