const fs = require('fs');
const path = './index.html';

let content = fs.readFileSync(path, 'utf8');

// Update flip cards
content = content.replace(/class="flip-front bg-cr5/g, 'class="flip-front bg-cr5/80 backdrop-blur-sm');
content = content.replace(/class="flip-back bg-cr5/g, 'class="flip-back bg-cr5/80 backdrop-blur-sm');

// Update publicaciones cards
content = content.replace(/snap-center bg-cr3/g, 'snap-center bg-cr3/80 backdrop-blur-sm');

fs.writeFileSync(path, content, 'utf8');
console.log("Updated index.html cards successfully.");
