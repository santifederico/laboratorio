const fs = require('fs');
const path = './pages/investigacion-desarrollo.html';

let content = fs.readFileSync(path, 'utf8');

const bgImages = [
    '../assets/img/aerial_forest.png',
    '../assets/img/aerial_desert.png',
    '../assets/img/aerial_environmental.png',
    '../assets/img/aerial_rural.png',
    '../assets/img/aerial_periurban.png',
    '../assets/img/aerial_urban.png'
];

let slideIndex = 0;

// Replace <section> in the slides
// The sections might be bg-cr3/90 or bg-crX/90
content = content.replace(/<section\s+class="bg-cr\d\/90\s+flex\s+flex-col\s+md:flex-row\s+min-h-screen\s+w-full\s+pt-8\s+md:pt-16\s+pb-16\s+items-stretch\s+overflow-hidden">/g, function(match) {
    if (slideIndex >= bgImages.length) {
        return match; // In case there are more sections than expected
    }
    let img = bgImages[slideIndex];
    slideIndex++;
    return `<section class="bg-cr5/80 bg-blend-multiply bg-cover bg-center grayscale flex flex-col md:flex-row min-h-screen w-full pt-8 md:pt-16 pb-16 items-stretch overflow-hidden" style="background-image: url('${img}');">`;
});

// Change h2 text color (text-cr5 to text-cr2)
content = content.replace(/(<h2 id="anim-meto-h2-[^>]*class="[^"]*)text-cr5([^"]*">)/g, '$1text-cr2$2');

// Change p text color (text-cr6 to text-cr2)
content = content.replace(/(<p id="anim-meto-parrafo-[^>]*class="[^"]*)text-cr6([^"]*">)/g, '$1text-cr2$2');

// Remove the img tags from the right column
content = content.replace(/<img id="anim-meto-img-slide\d+"[^>]*>/g, '');

fs.writeFileSync(path, content, 'utf8');
console.log("Updated investigacion-desarrollo.html successfully.");
