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
                coords: [-34.6622843,-58.4410592],
                lugar: "Ciudad de Buenos Aires, Argentina",
                nombreProyecto: "Proyecto de investigación académica de Villa Soldati para la inclusión urbana, Ciudad de Buenos Aires",
                organizaciones: "Ministerio de Ciencia y Tecnología de la Nación",
                sector: "Investigación",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.66357,-58.45473],
                lugar: "Ciudad de Buenos Aires, Argentina",
                nombreProyecto: "Plan de mejoramiento barrial de Los Piletones, Ciudad de Buenos Aires",
                organizaciones: "Ministerio Público de la Defensa | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.5505323, -58.5306575 ],
                lugar: "San Martín, Argentina",
                nombreProyecto: "Apoyo a ONGs locales, San Martín, Buenos Aires",
                organizaciones: "Ministerio de Ciencia y Tecnología de la Nación",
                sector: "Investigación",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.54905,-58.80406],
                lugar: "Moreno, Argentina",
                nombreProyecto: "Plan de mejoramiento barrial de Cuartel V, Moreno, Buenos Aires",
                organizaciones: "Asociación Civil Microenergía",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.64885,-58.81531],
                lugar: "Moreno, Argentina",
                nombreProyecto: "Proyecto urbano vecinal de Barrio Atalaya, Moreno, Buenos Aires",
                organizaciones: "Ministerio de Ciencia y Tecnología de la Nación",
                sector: "Investigación",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.577486,-59.124223],
                lugar: "Luján, Argentina",
                nombreProyecto: "Plan de integración socio urbana de barrios populares de Luján, Buenos Aires",
                organizaciones: "Municipio de Luján | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.5661734, -59.1152598],
                lugar: "Luján, Argentina",
                nombreProyecto: "Lineamientos para la actualización de Código de Ordenamiento Urbano de Luján, Buenos Aires",
                organizaciones: "Consejo Federal de Inversiones (CFI)| IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.411282,-58.754196],
                lugar: "Escobar, Argentina",
                nombreProyecto: "Plan de mejoramiento barrial de Los Pinos, Escobar, Buenos Aires",
                organizaciones: "TECHO | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.345756,-58.794193],
                lugar: "Escobar, Argentina",
                nombreProyecto: "Lineamientos para la prevención de asentamientos informales, Escobar, Buenos Aires",
                organizaciones: "Municipio de Escobar | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-31.681328,-63.882397],
                lugar: "Pilar, Argentina",
                nombreProyecto: "Plan de integración socio urbana de barrios populares, Pilar, Buenos Aires",
                organizaciones: "TECHO | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.677599,-58.561099],
                lugar: "La Matanza, Argentina",
                nombreProyecto: "Capacitación a funcionarios públicos, La Matanza, Buenos Aires",
                organizaciones: "Municipio de La Matanza | IDUS, FADU",
                sector: "Capacitaciones",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-34.819372,-58.465904],
                lugar: "Esteban Echeverría, Argentina",
                nombreProyecto: "Capacitación a funcionarios públicos, Esteban Echeverría, Buenos Aires",
                organizaciones: "Municipio de Esteban Echeverría | IDUS, FADU",
                sector: "Capacitaciones",
                herramienta: "Brújula / Actividades participativas / Talleres",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-24.12192, -65.40264],
                lugar: "Yala, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial de la Comisión Municipal de Yala, Jujuy",
                organizaciones: "Ministro del Interior, Obras Públicas y Vivienda de la Nación | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-24.389305,-65.261675],
                lugar: "El Carmen, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial de la Comisión Municipal de El Carmen, Jujuy",
                organizaciones: "Ministro del Interior, Obras Públicas y Vivienda de la Nación | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-24.257596,-65.207698],
                lugar: "Palpalá, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial del Municipio de Palpalá, Jujuy",
                organizaciones: "Ministro del Interior, Obras Públicas y Vivienda de la Nación | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-23.62750, -65.40959],
                lugar: "Maimará, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial de la Comisión Municipal de Maimará, Jujuy",
                organizaciones: "Ministro del Interior, Obras Públicas y Vivienda de la Nación | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-38.83096,-68.12433],
                lugar: "Salta, Argentina",
                nombreProyecto: "Plan de integración socio urbana de barrios populares de Salta, Salta",
                organizaciones: "TECHO | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-32.410382,-63.243356],
                lugar: "Villa María, Argentina",
                nombreProyecto: "Plan de integración socio urbana de barrios populares de Villa María, Córdoba",
                organizaciones: "Municipio de Villa María | IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-32.176593,-64.112853],
                lugar: "Río Tercero, Argentina",
                nombreProyecto: "Lineamientos para la integración de barrios sobre el río, Río Tercero, Córdoba",
                organizaciones: "IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-27.451152,-58.986567],
                lugar: "Resistencia, Argentina",
                nombreProyecto: "Capacitación a funcionarios públicos, Resistencia, Chaco",
                organizaciones: "Universidad del Nordeste | IDUS, FADU",
                sector: "Capacitaciones",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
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
                coords: [-28.353880,-65.707056],
                lugar: "Fray M. Esquiú, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial del Municipio de Fray M. Esquiú, Catamarca",
                organizaciones: "Consejo Federal de Inversiones (CFI), Facultad de Ciencias Económicas (UNC)",
                sector: "Gestión territorial",
                herramienta: "Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-26.694628,-66.047943],
                lugar: "Santa María, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial del Municipio de Santa María, Catamarca",
                organizaciones: "Consejo Federal de Inversiones (CFI), Facultad de Ciencias Económicas (UNC)",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-26.801213,-66.069857],
                lugar: "San José, Argentina",
                nombreProyecto: "Plan de Ordenamiento Territorial del Municipio de San José, Catamarca",
                organizaciones: "Consejo Federal de Inversiones (CFI), Facultad de Ciencias Económicas (UNC)",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-27.366817,-55.890965],
                lugar: "Posadas, Argentina",
                nombreProyecto: "Plan de integración socio urbana de barrios populares de Posadas, Misiones",
                organizaciones: "IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-41.133807,-71.309837],
                lugar: "Bariloche, Argentina",
                nombreProyecto: "Programa de apoyo a la emergencia habitacional, Bariloche, Río Negro",
                organizaciones: "IDUS, FADU",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-17.439996,-66.139702],
                lugar: "Cochabamba, Bolivia",
                nombreProyecto: "Plan de mejoramiento barrial de Plan 700, Cochabamba",
                organizaciones: "Fundación PROCASHA",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [-17.456326,-66.093385],
                lugar: "Cochabamba, Bolivia",
                nombreProyecto: "Plan de mejoramiento barrial de Cochabamba, Cochabamba",
                organizaciones: "Slum Dweller International",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [4.58156,-74.20949],
                lugar: "Soacha, Colombia",
                nombreProyecto: "Plan de mejoramiento barrial de Soacha, Cundinamarca",
                organizaciones: "Fundación Social",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [2.56849,-76.78160],
                lugar: "Cauca, Colombia",
                nombreProyecto: "Plan de Ordenamiento Rural del Departamento de Cauca, Colombia",
                organizaciones: "Organización Internacional para las Migraciones (OIM)",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            },
            {
                coords: [1.5681,-77.8426],
                lugar: "Nariño, Colombia",
                nombreProyecto: "Plan de Ordenamiento Rural del Departamento de Nariño, Colombia",
                organizaciones: "Organización Internacional para las Migraciones (OIM)",
                sector: "Gestión territorial",
                herramienta: "Plataforma / Brújula / Actividades participativas / Talleres / Desarrollo de instrumentos",
                iconoUrl: "./assets/icon/brujula.svg"
            }
        ];

        puntosInteres.forEach(p => {
            const marker = L.marker(p.coords, {
                icon: L.icon({
                    iconUrl: "/laboratorio/assets/icon/brujula.svg",
                    iconSize: [20, 20]
                })
            });

            marker
                .addTo(mapInstance)
                .bindPopup(`
            <div class="bg-white">
                <p class="text-sm tracking-[-0.07em] font-f1 leading-none my-0">${p.lugar}</p>
                <p class="text-base tracking-[-0.07em] font-bold font-f1 leading-none my-0">${p.nombreProyecto}</p>
                <p class="text-xs font-f1 leading-none my-0">Organizaciones: ${p.organizaciones}</p>
                <p class="text-xs font-f1 leading-none my-0">Sector: ${p.sector}</p>
                <p class="text-xs font-f1 leading-none my-0">Herramientas del Laboratorio utilizadas: ${p.herramienta}</p>
            </div>
        `);
        });


        mapInstance.invalidateSize();
    }, 1100);
}