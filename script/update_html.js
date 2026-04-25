const fs = require('fs');
const path = './index.html';

let content = fs.readFileSync(path, 'utf8');

// Replace <body>
content = content.replace('<body>', '<body class="bg-cr6">\n    <canvas id="territory-canvas" class="fixed inset-0 w-full h-full pointer-events-none z-[0]" style="mix-blend-mode: screen; opacity: 0.6;"></canvas>');

// Make main containers relative so their backgrounds can be dropped or they can be transparent?
// Wait, if body is bg-cr6 (black), and canvas is z-[0] (auto), then canvas is over body bg.
// If sections are relative, we can just make them transparent? No, we need the crX colors.
// Let's replace bg-crX with bg-crX/90 for sections and footers.

const regex = /(<section[^>]*class="[^"]*)(bg-cr[1-6])([^"]*")/g;
content = content.replace(regex, '$1$2/90$3');

// Carousel container
content = content.replace('<div id="methodology-carousel" class="relative w-full md:min-h-screen overflow-hidden bg-cr3">', '<div id="methodology-carousel" class="relative w-full md:min-h-screen overflow-hidden bg-cr3/90">');

// Slides inside carousel: they have bg-cr3. Let's make them transparent so they don't double the opacity
content = content.replace(/<section\s+class="bg-cr3\s+flex\s+flex-col/g, '<section class="bg-transparent flex flex-col');

// Footer
content = content.replace('<footer class="bg-cr6">', '<footer class="bg-cr6/90">');

// Add the script at the end
content = content.replace('</body>', '    <script type="module" src="/script/generative_bg.js"></script>\n</body>');

fs.writeFileSync(path, content, 'utf8');
console.log("Updated index.html successfully.");
