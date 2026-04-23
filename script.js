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
// Cambiamos la forma de obtener los puntos para que sea dinámica
const dots = document.querySelectorAll('.dot');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

let currentIndex = 0;
const totalSlides = dots.length; // Guardamos el total para evitar errores

function updateSlider(index) {
    // Movemos el slider
    slider.style.transform = `translateX(-${index * 100}%)`;
    
    // Actualizamos los puntos (dots)
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentIndex = index;
}

// Evento Siguiente
nextBtn.addEventListener('click', () => {
    let next = (currentIndex + 1) % totalSlides;
    updateSlider(next);
});

// Evento Anterior
prevBtn.addEventListener('click', () => {
    let prev = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider(prev);
});

// Click directo en los puntos
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateSlider(index);
    });
});

// Auto-play cada 10 segundos (lo subiste de 5 a 10 seg según tu código)
let autoPlay = setInterval(() => {
    let next = (currentIndex + 1) % totalSlides;
    updateSlider(next);
}, 10000);

// Opcional: Pausar el auto-play si el usuario interactúa manualmente
const resetTimer = () => {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => {
        let next = (currentIndex + 1) % totalSlides;
        updateSlider(next);
    }, 10000);
};

nextBtn.addEventListener('click', resetTimer);
prevBtn.addEventListener('click', resetTimer);

  document.addEventListener("DOMContentLoaded", function () {
            const modal = document.getElementById("modalAnuncio");
            const btnCerrar = document.querySelector(".close-modal");

            // 1. Verificamos si ya existe la "marca" en el navegador
            if (!sessionStorage.getItem("anuncioSesion")) {
                modal.style.display = "flex";
            } else {
                // Si YA existe, nos aseguramos de que esté oculto
                modal.style.display = "none";
            }

            // 2. Función para cerrar y guardar la elección
            function cerrarModal() {
                modal.style.display = "none";
                sessionStorage.setItem("anuncioSesion", "true");
            }

            // Eventos para cerrar
            btnCerrar.addEventListener("click", cerrarModal);

            // Opcional: Cerrar si hace clic fuera del contenido blanco
            window.addEventListener("click", function (event) {
                if (event.target === modal) {
                    cerrarModal();
                }
            });
        });


        document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Quitar clase activa de todos
            tabBtns.forEach(b => b.classList.remove('active'));
            // Añadir al seleccionado
            btn.classList.add('active');
            
            // Aquí podrías añadir lógica de filtrado real si tienes los datos
            console.log(`Filtrando por: ${btn.textContent}`);
        });
    });
});