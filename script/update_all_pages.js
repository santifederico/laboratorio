const fs = require('fs');
const path = require('path');

const pagesDir = './pages';
const htmlFiles = fs.readdirSync(pagesDir).filter(file => file.endsWith('.html'));

// The logic from update_html.js
function updateHtml(content) {
    // 1. Añadir bg-cr6 al body
    content = content.replace(/<body>/, '<body class="bg-cr6">');

    // 2. Insertar el canvas
    if (!content.includes('territory-canvas')) {
        content = content.replace(/<body class="bg-cr6">/, '<body class="bg-cr6">\n    <canvas id="territory-canvas" class="fixed inset-0 w-full h-full pointer-events-none z-[0]" style="mix-blend-mode: screen; opacity: 0.6;"></canvas>');
    }

    // 3. Añadir el script al final
    if (!content.includes('generative_bg.js')) {
        content = content.replace(/<\/body>/, '    <script type="module" src="/script/generative_bg.js"></script>\n</body>');
    }

    // 4. Convertir colores sólidos de fondo en las secciones y footer a translúcidos (/90)
    const bgClasses = ['bg-cr1', 'bg-cr2', 'bg-cr3', 'bg-cr4', 'bg-cr5', 'bg-cr6'];
    
    bgClasses.forEach(bg => {
        // Expresión regular para encontrar class="..." que contengan bg-crX pero NO bg-crX/90
        const regex = new RegExp(`class="([^"]*?\\b${bg}\\b)(?!/\\d+)([^"]*?)"`, 'g');
        content = content.replace(regex, (match, p1, p2) => {
            return `class="${p1}/90${p2}"`;
        });
    });
    
    // 5. Convertir bg-crX/90 en bg-crX/80 backdrop-blur-sm para las tarjetas (flip-front, flip-back, snap-center)
    // Actually the previous regex makes them /90, so we just replace /90 with /80 backdrop-blur-sm where needed.
    content = content.replace(/class="flip-front bg-cr5\/90/g, 'class="flip-front bg-cr5/80 backdrop-blur-sm');
    content = content.replace(/class="flip-back bg-cr5\/90/g, 'class="flip-back bg-cr5/80 backdrop-blur-sm');
    content = content.replace(/snap-center bg-cr3\/90/g, 'snap-center bg-cr3/80 backdrop-blur-sm');
    
    // Replace generic images if present (e.g. generica1.png)
    // We will use one of the aerial images, let's use aerial_urban.png as a default for these pages
    content = content.replace(/src="\.\.\/assets\/img\/generica\d*\.png"/g, 'src="../assets/img/aerial_urban.png"');
    // For images that use /assets instead of ../assets
    content = content.replace(/src="\/assets\/img\/generica\d*\.png"/g, 'src="/assets/img/aerial_urban.png"');
    
    // Make these generic images grayscale and slightly transparent like in index.html, and use object-cover if object-contain is there
    content = content.replace(/object-contain object-center transform opacity-0/g, 'object-cover object-center rounded-2xl transform opacity-0 grayscale opacity-70');
    
    // Also change nav from bg-cr6/50 to bg-cr6/50 (already transparent)
    // And for any hidden imgs that have been revealed, ensure they are shown nicely.
    
    return content;
}

htmlFiles.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let newContent = updateHtml(content);
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Updated ${file}`);
});

console.log("All pages updated successfully.");
