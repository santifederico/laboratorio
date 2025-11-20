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

// --- DATOS DE LA SECCIÓN METODOLOGÍA ---
const animacionMetodologia = {
    targetId: 'anim-meto-h2',
    elements: [
        'anim-meto-h2',
        'anim-meto-img',
        'anim-meto-parrafo',
        'anim-meto-boton'
    ],
    delay: 200
};

// --- DATOS DE LA SECCIÓN OBSERVATORIO ---
const animacionObservatorio = {
    targetId: 'anim-obs-h2', // Primer elemento de la sección (el h2)
    elements: [
        'anim-obs-h2',        // 1. h2
        'anim-obs-parrafo',   // 2. parrafo
        'anim-obs-mapa'       // 3. imagen mapa
    ],
    delay: 350 // Puedes ajustar este retraso (ej: un poco más lento)
};

// --- DATOS DE LA SECCIÓN LÍNEAS DE TRABAJO ---
const animacionLineas = {
    targetId: 'anim-lineas-h2', // Primer elemento de la sección
    elements: [
        'anim-lineas-h2',   // 1. h2
        'anim-lineas-img',  // 2. imagen
        'anim-lineas-col1', // 3. Div izquierda
        'anim-lineas-col2', // 4. Div central
        'anim-lineas-col3'  // 5. Div derecha
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};

// --- DATOS DE LA SECCIÓN EQUIPO ---
const animacionEquipo = {
    targetId: 'anim-equipo-h2', // Primer elemento de la sección
    elements: [
        'anim-equipo-h2',   // 1. h2
        'anim-equipo-parrafo',  // 2. imagen
        'anim-equipo-col1', // 3. Div izquierda
        'anim-equipo-col2', // 4. Div central
        'anim-equipo-col3'  // 5. Div derecha
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};

// --- DATOS DE LA SECCIÓN PUBLICACIONES ---
const animacionPublicaciones = {
    targetId: 'anim-publicaciones-h2', // Primer elemento de la sección
    elements: [
        'anim-publicaciones-h2',   // 1. h2
        'anim-publicaciones-col1', 
        'anim-publicaciones-col2', 
        'anim-publicaciones-col3',
        'anim-publicaciones-col4',
        'anim-publicaciones-col5'  
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};

// --- DATOS DE LA SECCIÓN PUBLICACIONES ---
const animacionAlianzas = {
    targetId: 'anim-alianzas-h2', // Primer elemento de la sección
    elements: [
        'anim-alianzas-h2',   // 1. h2
        'anim-alianzas-img1', 
        'anim-alianzas-img2'  
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};

// --- DATOS DE LA SECCIÓN NOVEDADES ---
const animacionNovedades = {
    targetId: 'anim-novedades-h2', // Primer elemento de la sección
    elements: [
        'anim-novedades-h2',   // 1. h2
        'anim-novedades-col1', 
        'anim-novedades-col2',
        'anim-novedades-col3'
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};

// --- DATOS DE LA SECCIÓN CONTACTO ---
const animacionContacto = {
    targetId: 'anim-contacto-h2', // Primer elemento de la sección
    elements: [
        'anim-contacto-h2',   // 1. h2
        'anim-contacto-img', 
        'anim-contacto-parrafo'
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};

// --- DATOS DE LA SECCIÓN LÍNEAS DE TRABAJO ---
const animacionInvestigacion = {
    targetId: 'anim-investigacion-h2', // Primer elemento de la sección
    elements: [
        'anim-investigacion-h2',   // 1. h2
        'anim-investigacion-img',  // 2. imagen
        'anim-investigacion-col1', // 3. Div izquierda
        'anim-investigacion-col2', // 4. Div central
        'anim-investigacion-col3'  // 5. Div derecha
    ],
    delay: 350 // Un retraso más corto para las columnas si quieres que aparezcan rápido
};


// --- FUNCIÓN DE UTILIDAD ---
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
        }, index * animationData.delay);
    });
}

// --- IMPLEMENTACIÓN DEL OBSERVADOR ---
document.addEventListener('DOMContentLoaded', () => {
    
    // Lista de todas las animaciones a observar
    const allAnimations = [
        animacionPrincipal, 
        animacionMetodologia, 
        animacionObservatorio,
        animacionLineas,
        animacionEquipo,
        animacionPublicaciones,
        animacionAlianzas,
        animacionNovedades,
        animacionContacto,
        animacionInvestigacion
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