// =======================================================
// === ESTADO GLOBAL ===
// =======================================================

// Instancia única del mapa Leaflet
let mapInstance = null;

// =======================================================
// === CONFIGURACIÓN DE ANIMACIONES ===
// =======================================================

const animations = [
    {
        targetId: 'anim-h1',
        elements: [
            'anim-h1',
            'anim-logo-img',
            'anim-logo-text',
            'anim-index-img',
            'anim-parrafo',
            'anim-boton'
        ],
        delay: 300
    },
    {
        targetId: 'anim-obs-h2',
        elements: [
            'anim-obs-h2',
            'anim-obs-parrafo',
            'mapContainer'
        ],
        delay: 350
    },
    {
        targetId: 'anim-lineas-h2',
        elements: [
            'anim-lineas-h2',
            'anim-lineas-img',
            'anim-lineas-col1',
            'anim-lineas-col2',
            'anim-lineas-col3'
        ],
        delay: 350
    },
    {
        targetId: 'anim-equipo-h2',
        elements: [
            'anim-equipo-h2',
            'anim-equipo-parrafo',
            'anim-equipo-col1',
            'anim-equipo-col2',
            'anim-equipo-col3'
        ],
        delay: 350
    },
    {
        targetId: 'anim-publicaciones-h2',
        elements: [
            'anim-publicaciones-h2',
            'anim-publicaciones-col1',
            'anim-publicaciones-col2',
            'anim-publicaciones-col3',
            'anim-publicaciones-col4',
            'anim-publicaciones-col5'
        ],
        delay: 350
    },
    {
        targetId: 'anim-alianzas-h2',
        elements: [
            'anim-alianzas-h2',
            'anim-alianzas-img1',
            'anim-alianzas-grid-lg-xl',
            'anim-alianzas-carrusel-md',
            'anim-alianzas-carrusel-sm'
        ],
        delay: 350
    },
    {
        targetId: 'anim-novedades-h2',
        elements: [
            'anim-novedades-h2',
            'anim-novedades-col1',
            'anim-novedades-col2',
            'anim-novedades-col3'
        ],
        delay: 350
    },
    {
        targetId: 'anim-contacto-h2',
        elements: [
            'anim-contacto-h2',
            'anim-contacto-img',
            'anim-contacto-parrafo'
        ],
        delay: 350
    },
    {
        targetId: 'anim-investigacion-h2',
        elements: [
            'anim-investigacion-h2',
            'anim-investigacion-img',
            'anim-investigacion-col1',
            'anim-investigacion-col2',
            'anim-investigacion-col3'
        ],
        delay: 350
    },
    {
        targetId: 'anim-gestion-implementacion-h2',
        elements: [
            'anim-gestion-implementacion-h2',
            'anim-gestion-implementacion-img',
            'anim-gestion-implementacion-parrafo',
            'anim-gestion-implementacion-boton'
        ],
        delay: 350
    },
    {
        targetId: 'anim-repo-h2',
        elements: [
            'anim-repo-h2',
            'anim-repo-parrafo',
            'anim-repo-card1',
            'anim-repo-card2'
        ],
        delay: 350
    },
    {
        targetId: 'anim-sumarse-h2',
        elements: [
            'anim-sumarse-h2',
            'anim-sumarse-parrafo',
            'anim-sumarse-form'
        ],
        delay: 350
    }
];

// =======================================================
// === MAPA LEAFLET ===
// =======================================================

function initializeLeafletMap() {
    if (typeof L === 'undefined' || mapInstance !== null) return;

    setTimeout(() => {
        if (typeof L === 'undefined' || mapInstance !== null) return;

        mapInstance = L.map('mapContainer', {
            center: [-21.29, -60.29],
            zoom: 3
        });

        L.tileLayer(
            'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
            {
                attribution: 'Tiles © Esri',
                maxZoom: 16,
                zIndex: 1
            }
        ).addTo(mapInstance);

        const puntosInteres = [
            {
                coords: [-26.71141, -66.05307],
                lugar: "Santa María, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial del Departamento de Santa María, Catamarca",
                organizaciones: "CFI, UNC",
                sector: "Gestión territorial",
                herramienta: "Brújula / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-28.73229, -65.96586],
                lugar: "Huillapima, Argentina",
                nombreProyecto: "POT Huillapima",
                organizaciones: "CFI, UNC",
                sector: "Gestión territorial",
                herramienta: "Brújula",
                iconoUrl: "./assets/icon/brujula.svg"
            }
        ];

        puntosInteres.forEach(p => {
            const marker = L.marker(p.coords, {
                icon: L.icon({
                    iconUrl: p.iconoUrl,
                    iconSize: [20, 20]
                })
            });

            marker
                .addTo(mapInstance)
                .bindPopup(`
                    <div>
                        <p class="text-sm font-bold">${p.lugar}</p>
                        <p class="text-xs">${p.nombreProyecto}</p>
                        <p class="text-xs">${p.organizaciones}</p>
                    </div>
                `);
        });

        mapInstance.invalidateSize();
    }, 1100);
}

// =======================================================
// === ANIMACIONES ===
// =======================================================

function showElement(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('opacity-0');
}

function startSequentialAnimation({ elements, delay }) {
    elements.forEach((id, index) => {
        setTimeout(() => {
            showElement(id);
            if (id === 'mapContainer') initializeLeafletMap();
        }, index * delay);
    });
}

function initAnimations() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const anim = animations.find(a => a.targetId === entry.target.id);
            if (anim) {
                startSequentialAnimation(anim);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animations.forEach(anim => {
        const el = document.getElementById(anim.targetId);
        if (el) observer.observe(el);
    });
}

// =======================================================
// === ROUTER POR PATH ===
// =======================================================

function initRouting() {
    const path = window.location.pathname.replace("/", "");

    const routes = {
        "gestion-implementacion": "#gestion-implementacion",
        "servicios": "#servicios",
        "publicaciones": "#publicaciones",
        "metodologia": "#methodology-carousel",
        "novedades": "#novedades",
        "observatorio": "#observatorio",
        "equipo": "#equipo",
        "contacto": "#contacto",
        "repositorio": "#repositorio",
        "tutorial-app1": "#tutorial-app1",
        "login": "#login",
        "sumarse": "#sumarse",
        "ide-laboratorio": "#ide-laboratorio"
    };

    const selector = routes[path];
    if (selector) {
        const section = document.querySelector(selector);
        if (section) section.scrollIntoView({ behavior: "smooth" });
    }
}

// =======================================================
// === CAROUSEL ===
// =======================================================

function initCarousel() {
    const slides = document.querySelectorAll(".slide");
    const indicators = document.querySelectorAll(".indicator");
    if (!slides.length) return;

    let current = 0;
    const interval = 6000;

    function showSlide(i) {
        slides.forEach((s, idx) => {
            s.classList.toggle("opacity-100", idx === i);
            s.classList.toggle("opacity-0", idx !== i);
        });

        indicators.forEach((d, idx) => {
            d.classList.toggle("bg-gray-600", idx === i);
            d.classList.toggle("bg-gray-400", idx !== i);
        });

        current = i;
    }

    let timer = setInterval(() => {
        showSlide((current + 1) % slides.length);
    }, interval);

    indicators.forEach((btn, i) => {
        btn.addEventListener("click", () => {
            clearInterval(timer);
            showSlide(i);
            timer = setInterval(() => showSlide((i + 1) % slides.length), interval);
        });
    });

    showSlide(0);
}

// =======================================================
// === POPOVERS ===
// =======================================================

function initPopovers() {
    document.querySelectorAll("[data-popover]").forEach(btn => {
        const pop = document.getElementById(btn.dataset.popover);
        if (!pop) return;

        btn.addEventListener("mouseenter", () => pop.classList.remove("hidden"));
        btn.addEventListener("mouseleave", () => {
            setTimeout(() => {
                if (!pop.matches(":hover")) pop.classList.add("hidden");
            }, 80);
        });

        pop.addEventListener("mouseleave", () => pop.classList.add("hidden"));
    });
}

// =======================================================
// === INIT GENERAL ===
// =======================================================

document.addEventListener("DOMContentLoaded", () => {
    initRouting();
    initAnimations();
    initCarousel();
    initPopovers();
});
