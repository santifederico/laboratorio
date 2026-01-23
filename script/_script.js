

// Variable global para almacenar la instancia del mapa.
// Inicialmente nula. Esto evita inicializar el mapa dos veces.
let mapInstance = null;


// --- DATOS DE LA PRIMERA SECCIÓN ---
const animacionPrincipal = {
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
};

// --- DATOS DE LA SECCIÓN OBSERVATORIO ---
const animacionObservatorio = {
    targetId: 'anim-obs-h2',
    elements: [
        'anim-obs-h2',
        'anim-obs-parrafo',
        'mapContainer' // ID del contenedor del mapa
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN LÍNEAS DE TRABAJO ---
const animacionLineas = {
    targetId: 'anim-lineas-h2', // Primer elemento de la sección
    elements: [
        'anim-lineas-h2',   // 1. h2
        'anim-lineas-img',  // 2. imagen
        'anim-lineas-col1', // 3. Div izquierda
        'anim-lineas-col2', // 4. Div central
        'anim-lineas-col3'  // 5. Div derecha
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN EQUIPO ---
const animacionEquipo = {
    targetId: 'anim-equipo-h2', // Primer elemento de la sección
    elements: [
        'anim-equipo-h2',   // 1. h2
        'anim-equipo-parrafo',  // 2. imagen
        'anim-equipo-col1', // 3. Div izquierda
        'anim-equipo-col2', // 4. Div central
        'anim-equipo-col3'  // 5. Div derecha
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN PUBLICACIONES ---
const animacionPublicaciones = {
    targetId: 'anim-publicaciones-h2', // Primer elemento de la sección
    elements: [
        'anim-publicaciones-h2',   // 1. h2
        'anim-publicaciones-col1',
        'anim-publicaciones-col2',
        'anim-publicaciones-col3',
        'anim-publicaciones-col4',
        'anim-publicaciones-col5'
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN ALIANZAS ---
const animacionAlianzas = {
    targetId: 'anim-alianzas-h2', // Primer elemento de la sección
    elements: [
        'anim-alianzas-h2',   // 1. h2
        'anim-alianzas-img1',
        'anim-alianzas-grid-lg-xl',
        'anim-alianzas-carrusel-md',
        'anim-alianzas-carrusel-sm'
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN NOVEDADES ---
const animacionNovedades = {
    targetId: 'anim-novedades-h2', // Primer elemento de la sección
    elements: [
        'anim-novedades-h2',   // 1. h2
        'anim-novedades-col1',
        'anim-novedades-col2',
        'anim-novedades-col3'
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN CONTACTO ---
const animacionContacto = {
    targetId: 'anim-contacto-h2', // Primer elemento de la sección
    elements: [
        'anim-contacto-h2',   // 1. h2
        'anim-contacto-img',
        'anim-contacto-parrafo'
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN LÍNEAS DE TRABAJO ---
const animacionInvestigacion = {
    targetId: 'anim-investigacion-h2', // Primer elemento de la sección
    elements: [
        'anim-investigacion-h2',   // 1. h2
        'anim-investigacion-img',  // 2. imagen
        'anim-investigacion-col1', // 3. Div izquierda
        'anim-investigacion-col2', // 4. Div central
        'anim-investigacion-col3'  // 5. Div derecha
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN CONSULTORIAS ---
const animacionGestion = {
    targetId: 'anim-gestion-implementacion-h2', // Primer elemento de la sección
    elements: [
        'anim-gestion-implementacion-h2',   // 1. h2
        'anim-gestion-implementacion-img',  // 2. imagen
        'anim-gestion-implementacion-parrafo',
        'anim-gestion-implementacion-boton'
        // 3. Div izquierda
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN BLOG ---
const animacionRepo = {
    targetId: 'anim-repo-h2', 
    elements: [
        'anim-repo-h2',       // 1. Título
        'anim-repo-parrafo',  // 2. Descripción
        'anim-repo-card1',    // 3. Validador de objetos
        'anim-repo-card2',    // 4. Chatbot Normativo (NUEVA)
        // 'anim-repo-card3', // 5. Espacio para futura tarjeta
    ],
    delay: 350
};

// --- DATOS DE LA SECCIÓN BLOG ---
const animacionSumarse = {
    targetId: 'anim-sumarse-h2', // Primer elemento de la sección
    elements: [
        'anim-sumarse-h2',   // 1. h2
        'anim-sumarse-parrafo',  // 2. imagen
        'anim-sumarse-form',
        //'anim-consultorias-boton'
        // 3. Div izquierda
    ],
    delay: 350
};

// =======================================================
// === FUNCIONES MAPA LEAFLET (VERSIÓN FINAL) ===
// =======================================================

function initializeLeafletMap() {
    // 1. Verifica si Leaflet ya está cargado O si el mapa ya fue inicializado (usando la variable global)
    if (typeof L === 'undefined' || mapInstance !== null) {
        return;
    }

    // 2. Ejecutamos la inicialización COMPLETA DENTRO del timeout
    // Esto asegura que Leaflet solo se ejecute una vez que el contenedor ha sido visible
    // durante un tiempo prudente para que el CSS de Tailwind se aplique (h-96).
    setTimeout(() => {

        // Verificación final para evitar inicialización doble
        if (typeof L !== 'undefined' && mapInstance === null) {

            // 2.1. Inicializa el mapa (Asignación a la variable global mapInstance)
            mapInstance = L.map('mapContainer', {
                center: [-21.29, -60.29], // Coordenadas iniciales (AJUSTA ESTO)
                zoom: 3,
            });

            // 2.2. Agrega la capa de mosaicos con el estilo Esri World Gray Canvas
            L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
                // Opciones del mapa de Esri
                attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
                maxZoom: 16,
                // Mantener zIndex bajo para evitar que el mapa tape el Navbar
                zIndex: 1
            }).addTo(mapInstance);

            // 2.3. Definición de Puntos de Interés
            const puntosInteres = [
                {
                    coords: [-26.71141, -66.05307],
                    lugar: "Santa María, Argentina",
                    nombreProyecto: "Plan de Ordenamiento Territorial del Departamento de Santa María, Catamarca",
                    organizaciones: "Consejo Federal de Inversiones (CFI), Facultad de Ciencias Económicas (UNC)",
                    sector: "Gestión territorial",
                    herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                    iconoUrl: "./assets/icon/brujula.svg"
                },
                {
                    coords: [-28.73229, -65.96586],
                    lugar: "Huillapima, Argentina",
                    nombreProyecto: "Plan de Ordenamiento Territorial del Municipio de Huillapima, Catamarca",
                    organizaciones: "Consejo Federal de Inversiones (CFI), Facultad de Ciencias Económicas (UNC)",
                    sector: "Gestión territorial",
                    herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                    iconoUrl: "./assets/icon/brujula.svg"
                },
                {
                    coords: [-24.12192, -65.40264],
                    lugar: "Yala, Argentina",
                    nombreProyecto: "Plan de Ordenamiento Territorial de la Comisión Municipal de Yala, Jujuy",
                    organizaciones: "Ministro del Interior, Obras Públicas y Vivienda de la Nación, FADU",
                    sector: "Gestión territorial",
                    herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                    iconoUrl: "./assets/icon/brujula.svg"
                },
                {
                    coords: [-23.62750, -65.40959],
                    lugar: "Maimará, Argentina",
                    nombreProyecto: "Plan de Ordenamiento Territorial de la Comisión Municipal de Yala, Jujuy",
                    organizaciones: "Ministro del Interior, Obras Públicas y Vivienda de la Nación, FADU",
                    sector: "Gestión territorial",
                    herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                    iconoUrl: "./assets/icon/brujula.svg"
                },
                {
                    coords: [-34.5661734, -59.1152598],
                    lugar: "Luján, Argentina",
                    nombreProyecto: "Lineamientos para la actualización de Código de Ordenamiento Urbano de Luján, Buenos Aires",
                    organizaciones: "Consejo Federal de Inversiones (CFI)",
                    sector: "Gestión territorial",
                    herramienta: "Brújula / Actividades participativas / Talleres",
                    iconoUrl: "./assets/icon/brujula.svg"
                }
            ];

            // 2.4. Agrega los marcadores y Popups (con estilo Tailwind)
            puntosInteres.forEach(punto => {
                let markerOptions = {};

                if (punto.iconoUrl) {
                    markerOptions.icon = L.icon({
                        iconUrl: punto.iconoUrl, iconSize: [20, 20],
                        iconAnchor: [16, 32], popupAnchor: [0, -32]
                    });
                }

                const popupContent = `
                    <div class="bg-white">
                        <p class="text-sm tracking-[-0.07em] font-f1 leading-none my-0">${punto.lugar}</p>
                        <p class="text-base tracking-[-0.07em] font-bold font-f1 leading-none my-0">${punto.nombreProyecto}</p>
                        <p class="text-xs font-f1 leading-none my-0">Organizaciones: ${punto.organizaciones}</p>
                        <p class="text-xs font-f1 leading-none my-0">Sector: ${punto.sector}</p>
                        <p class="text-xs font-f1 leading-none my-0">Herramientas del Laboratorio utilizadas: ${punto.herramienta}</p>
                    </div>
                `;

                L.marker(punto.coords, markerOptions)
                    .addTo(mapInstance)
                    .bindPopup(popupContent);
            });

            // 2.5. Llama a invalidateSize() inmediatamente después de la creación
            // En este caso, lo llamamos de todos modos por si acaso, pero ya no es la principal corrección.
            mapInstance.invalidateSize();
        }
    }, 1100); // 1100ms > duration-1000 de tu animación CSS
}

// =======================================================
// === FUNCIONES DE ANIMACIÓN Y OBSERVACIÓN ===
// =======================================================

function showElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.classList.remove('opacity-0');
    }
}

function startSequentialAnimation(animationData) {
    animationData.elements.forEach((id, index) => {
        setTimeout(() => {
            showElement(id);

            // LLAMADA CLAVE PARA EL MAPA:
            if (id === 'mapContainer') {
                initializeLeafletMap();
            }

        }, index * animationData.delay);
    });
}

// --- IMPLEMENTACIÓN DEL OBSERVADOR ---
document.addEventListener("DOMContentLoaded", function() {
  const path = window.location.pathname.replace("/", "");

  if (path === "gestion-implementacion") {
    const section = document.querySelector('#gestion-implementacion');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "servicios") {
    const section = document.querySelector('#servicios');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "publicaciones") {
    const section = document.querySelector('#publicaciones');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "metodologia") {
    const section = document.querySelector('#methodology-carousel');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "novedades") {
    const section = document.querySelector('#novedades');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "observatorio") {
    const section = document.querySelector('#observatorio');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "equipo") {
    const section = document.querySelector('#equipo');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "contacto") {
    const section = document.querySelector('#contacto');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "pagina-construccion") {
    const section = document.querySelector('#pagina-construccion');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "repositorio") {
    const section = document.querySelector('#repositorio');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "tutorial-app1") {
    const section = document.querySelector('#tutorial-app1');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

  if (path === "login") {
    const section = document.querySelector('#login');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

  if (path === "sumarse") {
    const section = document.querySelector('#sumarse');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}
  if (path === "ide-laboratorio") {
    const section = document.querySelector('#ide-laboratorio');
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
    }
});


document.addEventListener('DOMContentLoaded', () => {

    // Lista de todas las animaciones a observar
    const allAnimations = [
        animacionPrincipal,
        animacionObservatorio,
        animacionLineas,
        animacionEquipo,
        animacionPublicaciones,
        animacionAlianzas,
        animacionNovedades,
        animacionContacto,
        animacionInvestigacion,
        animacionGestion,
        animacionRepo,
        animacionSumarse,
    ];

    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Busca qué animación corresponde al elemento objetivo que entró en la vista
                const foundAnimation = allAnimations.find(
                    anim => anim.targetId === entry.target.id
                );

                if (foundAnimation) {
                    startSequentialAnimation(foundAnimation);
                    // Dejar de observar el elemento una vez que se activa la animación
                    observer.unobserve(entry.target);
                }
            }
        });
    }, options);

    // INICIAR OBSERVACIÓN: Observa el primer elemento de cada sección
    allAnimations.forEach(animation => {
        const targetElement = document.getElementById(animation.targetId);
        if (targetElement) {
            observer.observe(targetElement);
        }
    });
});

// CONTROLES DEL CAROUSEL //

document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".slide");
    const indicators = document.querySelectorAll(".indicator");

    let current = 0;
    const interval = 6000; // 8 segundos

    function showSlide(i) {
        slides.forEach((slide, index) => {
            slide.classList.toggle("opacity-100", index === i);
            slide.classList.toggle("opacity-0", index !== i);
        });

        indicators.forEach((dot, index) => {
            dot.classList.toggle("bg-gray-600", index === i);
            dot.classList.toggle("bg-gray-400", index !== i);
        });

        current = i;
    }

    function nextSlide() {
        const next = (current + 1) % slides.length;
        showSlide(next);
    }

    // autoplay
    let timer = setInterval(nextSlide, interval);

    // botones indicadores
    indicators.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            clearInterval(timer);
            showSlide(index);
            timer = setInterval(nextSlide, interval);
        });
    });

    // iniciar
    showSlide(0);
});

// CONTROLES POPOVERS //

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("[data-popover]");

    buttons.forEach(btn => {
        const pop = document.getElementById(btn.dataset.popover);

        // Mostrar al pasar el mouse
        btn.addEventListener("mouseenter", () => {
            pop.classList.remove("hidden");
        });

        // Ocultar cuando sale
        btn.addEventListener("mouseleave", () => {
            setTimeout(() => {
                if (!pop.matches(":hover")) pop.classList.add("hidden");
            }, 80);
        });

        // Ocultar al salir del popover también
        pop.addEventListener("mouseleave", () => {
            pop.classList.add("hidden");
        });
    });
});
