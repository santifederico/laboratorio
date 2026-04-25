const fs = require('fs');
const path = './index.html';

let content = fs.readFileSync(path, 'utf8');

// The 4 slides sections in methodology
const bgImages = [
    './assets/img/aerial_rural.png',
    './assets/img/aerial_periurban.png',
    './assets/img/aerial_environmental.png',
    './assets/img/aerial_urban.png'
];

let slideIndex = 0;
// We need to replace the section tags of the slides
// Currently they are: <section class="bg-cr3/90 flex flex-col md:flex-row min-h-screen w-full pt-8 md:pt-16 pb-16 items-stretch overflow-hidden">
content = content.replace(/<section\s+class="bg-cr3\/90\s+flex\s+flex-col\s+md:flex-row\s+min-h-screen\s+w-full\s+pt-8\s+md:pt-16\s+pb-16\s+items-stretch\s+overflow-hidden">/g, function(match) {
    let img = bgImages[slideIndex];
    slideIndex++;
    return `<section class="bg-cr5/80 bg-blend-multiply bg-cover bg-center grayscale flex flex-col md:flex-row min-h-screen w-full pt-8 md:pt-16 pb-16 items-stretch overflow-hidden" style="background-image: url('${img}');">`;
});

// Change h2 text color in methodology
// Only the ones starting with id="anim-meto-h2
content = content.replace(/(<h2 id="anim-meto-h2-slide\d+"[^>]*class="[^"]*)text-cr5([^"]*">)/g, '$1text-cr2$2');

// Change p text color in methodology
// Only the ones starting with id="anim-meto-parrafo
content = content.replace(/(<p id="anim-meto-parrafo-slide\d+"[^>]*class="[^"]*)text-cr6([^"]*">)/g, '$1text-cr2$2');

// Remove the img tags from the right column
content = content.replace(/<img id="anim-meto-img-slide\d+"[^>]*>/g, '');

fs.writeFileSync(path, content, 'utf8');
console.log("Updated index.html methodology slides successfully.");
