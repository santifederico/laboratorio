const fs = require('fs');
const path = './index.html';

let content = fs.readFileSync(path, 'utf8');

// The images in methodology carousel are inside: <img id="anim-meto-img-slideX" class="w-full h-full object-contain object-center transform opacity-0 transition-all duration-1000 ease-out" src="./assets/img/metodologia-brujula.png"
// Let's replace the src and add grayscale class. Also, we can make object-contain into object-cover and rounded-lg to make them look like beautiful aerial photos.

content = content.replace(
    /id="anim-meto-img-slide1"[^>]*src="\.\/assets\/img\/metodologia-brujula\.png"/,
    'id="anim-meto-img-slide1" class="w-full h-full object-cover object-center rounded-2xl transform opacity-0 transition-all duration-1000 ease-out grayscale opacity-70" src="./assets/img/aerial_rural.png"'
);

content = content.replace(
    /id="anim-meto-img-slide2"[^>]*src="\.\/assets\/img\/metodologia-brujula\.png"/,
    'id="anim-meto-img-slide2" class="w-full h-full object-cover object-center rounded-2xl transform opacity-0 transition-all duration-1000 ease-out grayscale opacity-70" src="./assets/img/aerial_periurban.png"'
);

content = content.replace(
    /id="anim-meto-img-slide3"[^>]*src="\.\/assets\/img\/metodologia-brujula\.png"/,
    'id="anim-meto-img-slide3" class="w-full h-full object-cover object-center rounded-2xl transform opacity-0 transition-all duration-1000 ease-out grayscale opacity-70" src="./assets/img/aerial_environmental.png"'
);

content = content.replace(
    /id="anim-meto-img-slide4"[^>]*src="\.\/assets\/img\/metodologia-brujula\.png"/,
    'id="anim-meto-img-slide4" class="w-full h-full object-cover object-center rounded-2xl transform opacity-0 transition-all duration-1000 ease-out grayscale opacity-70" src="./assets/img/aerial_rural.png"'
);

// If they want these images as backgrounds on mobile, we can add them to the section background, but the prompt says "incorporar imagenes ... en aquellas secciones ... para darle algo mas de vida". 
// Adding them where the hidden placeholder was, but maybe we should un-hide them on mobile?
// The container is: <div class="hidden md:flex md:w-1/3 flex-col md:mt-0 bg-transparent md:px-8">
// Let's make it visible on mobile but smaller, or just keep it hidden on mobile and add it as background to the text cards in Publications?
// Wait, the prompt specifically says "en aquellas secciones (carrouseles) que tienen solo texto". This sounds like Publicaciones!
// The Publicaciones mobile carousel has 5 cards. Let's add background images to them too just in case!

const bgImages = [
    './assets/img/aerial_rural.png',
    './assets/img/aerial_periurban.png',
    './assets/img/aerial_environmental.png',
    './assets/img/aerial_rural.png',
    './assets/img/aerial_periurban.png'
];

let pubMatches = content.match(/snap-center bg-cr3\/80 backdrop-blur-sm p-4 border border-cr5 shadow-lg rounded-lg/g);

if(pubMatches && pubMatches.length === 5) {
    let index = 0;
    content = content.replace(/snap-center bg-cr3\/80 backdrop-blur-sm p-4 border border-cr5 shadow-lg rounded-lg/g, function(match) {
        let replacement = `snap-center p-4 border border-cr5 shadow-lg rounded-lg bg-cover bg-center bg-blend-multiply bg-gray-400 grayscale`;
        // We'll add the inline style
        let res = match; // fallback
        res = replacement + `" style="background-image: url('${bgImages[index]}');`;
        index++;
        return res;
    });
}

// For the desktop Publications section, there are also 5 divs.
let colMatches = content.match(/id="anim-publicaciones-col\d+" class="flex flex-col opacity-0 transition-all duration-1000 ease-out h-full"/g);
if(colMatches) {
    let index = 0;
    content = content.replace(/id="anim-publicaciones-col\d+" class="flex flex-col opacity-0 transition-all duration-1000 ease-out h-full"/g, function(match) {
        let idMatch = match.match(/id="(anim-publicaciones-col\d+)"/)[1];
        let res = `id="${idMatch}" class="flex flex-col opacity-0 transition-all duration-1000 ease-out h-full bg-cover bg-center bg-blend-multiply bg-gray-400 grayscale rounded-xl p-6 shadow-lg border border-cr5" style="background-image: url('${bgImages[index]}');"`;
        index++;
        return res;
    });
}

fs.writeFileSync(path, content, 'utf8');
console.log("Updated index.html successfully.");
