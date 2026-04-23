document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navContent = document.getElementById('nav-content');

    menuToggle.addEventListener('click', () => {
        // Alternar clase para mostrar el menú
        navContent.classList.toggle('active');
        
        // Cambiar icono de hamburguesa a X
        const icon = menuToggle.querySelector('i');
        if (navContent.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Cerrar menú si se hace clic fuera (opcional)
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navContent.contains(e.target)) {
            navContent.classList.remove('active');
            menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        }
    });
});

const slider = document.getElementById('carousel-slider');
const dots = document.querySelectorAll('.dot');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

let currentIndex = 0;

function updateSlider(index) {
    slider.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    currentIndex = index;
}

nextBtn.addEventListener('click', () => {
    let next = (currentIndex + 1) % dots.length;
    updateSlider(next);
});

prevBtn.addEventListener('click', () => {
    let prev = (currentIndex - 1 + dots.length) % dots.length;
    updateSlider(prev);
});

// Auto-play cada 5 segundos
setInterval(() => {
    let next = (currentIndex + 1) % dots.length;
    updateSlider(next);
}, 10000);