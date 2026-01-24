// =======================================================
// === MAPA LEAFLET (map.js) ===
// =======================================================

// Estado interno del módulo
let mapInstance = null;

export function initializeLeafletMap() {
    // Evitar doble inicialización o ejecución sin Leaflet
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
                    <div class="bg-white">
                        <p class="text-sm tracking-[-0.07em] font-f1 leading-none my-0">${punto.lugar}</p>
                        <p class="text-base tracking-[-0.07em] font-bold font-f1 leading-none my-0">${punto.nombreProyecto}</p>
                        <p class="text-xs font-f1 leading-none my-0">Organizaciones: ${punto.organizaciones}</p>
                        <p class="text-xs font-f1 leading-none my-0">Sector: ${punto.sector}</p>
                        <p class="text-xs font-f1 leading-none my-0">Herramientas del Laboratorio utilizadas: ${punto.herramienta}</p>
                    </div>
                `);
        });

        mapInstance.invalidateSize();
    }, 1100);
}