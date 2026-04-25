const canvas = document.getElementById('territory-canvas');

if (canvas) {
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let time = 0;
    let scrollY = window.scrollY;
    
    const cellSize = 12; // Resolución de la cuadrícula para Marching Squares
    let cols, rows;
    let field = [];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        cols = Math.floor(width / cellSize) + 2;
        rows = Math.floor(height / cellSize) + 2;
        field = new Float32Array(cols * rows);
    }
    
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    });
    
    resize();
    
    // Función matemática para generar un campo escalar continuo muy orgánico
    // (similar a Perlin noise pero usando ondas senoidales rotadas - Domain Warping)
    function evalField(x, y, z) {
        let v = 0;
        let amp = 1;
        
        // Rotación base para evitar alineación ortogonal
        let px = x * 0.707 - y * 0.707;
        let py = x * 0.707 + y * 0.707;
        
        for (let i = 0; i < 4; i++) {
            v += Math.sin(px * 0.003 + z) * Math.cos(py * 0.003 + z * 0.5) * amp;
            
            // Rotar y escalar el espacio para la siguiente octava (detalle)
            let nx = px * 0.8 - py * 0.6;
            let ny = px * 0.6 + py * 0.8;
            px = nx * 1.8;
            py = ny * 1.8;
            
            amp *= 0.45;
        }
        return v;
    }
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        time += 0.001; // Velocidad de evolución temporal
        
        let parallaxFactor = 0.5; // Velocidad de paneo al hacer scroll
        let scrollOffset = scrollY * parallaxFactor;
        
        // 1. Evaluar el campo en la cuadrícula
        let z = time;
        let i = 0;
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                let px = x * cellSize;
                let py = y * cellSize - scrollOffset;
                
                let val = evalField(px, py, z);
                
                // Multiplicamos por la densidad de líneas deseada
                // val está aprox entre -1.8 y 1.8. Lo multiplicamos para tener ~40 niveles.
                field[i++] = val * 12; 
            }
        }
        
        // 2. Marching Squares
        let normalPaths = new Path2D();
        let indexPaths = new Path2D(); // Curvas maestras (más gruesas)
        
        for (let y = 0; y < rows - 1; y++) {
            for (let x = 0; x < cols - 1; x++) {
                let idx = x + y * cols;
                let vTL = field[idx];
                let vTR = field[idx + 1];
                let vBL = field[idx + cols];
                let vBR = field[idx + cols + 1];
                
                let minV = Math.floor(Math.min(vTL, vTR, vBL, vBR));
                let maxV = Math.floor(Math.max(vTL, vTR, vBL, vBR));
                
                // Si la celda cruza un nivel entero, dibujamos la curva
                for (let L = minV + 1; L <= maxV; L++) {
                    let state = 0;
                    if (vTL >= L) state |= 8;
                    if (vTR >= L) state |= 4;
                    if (vBR >= L) state |= 2;
                    if (vBL >= L) state |= 1;
                    
                    if (state === 0 || state === 15) continue;
                    
                    let path = (L % 4 === 0) ? indexPaths : normalPaths;
                    
                    let a = [x + (L - vTL) / (vTR - vTL), y];
                    let b = [x + 1, y + (L - vTR) / (vBR - vTR)];
                    let c = [x + (L - vBL) / (vBR - vBL), y + 1];
                    let d = [x, y + (L - vTL) / (vBL - vTL)];
                    
                    switch(state) {
                        case 1: drawLine(path, d, c); break;
                        case 2: drawLine(path, c, b); break;
                        case 3: drawLine(path, d, b); break;
                        case 4: drawLine(path, a, b); break;
                        case 5: drawLine(path, a, b); drawLine(path, c, d); break; // Punto de ensilladura
                        case 6: drawLine(path, a, c); break;
                        case 7: drawLine(path, a, d); break;
                        case 8: drawLine(path, a, d); break;
                        case 9: drawLine(path, a, c); break;
                        case 10: drawLine(path, a, d); drawLine(path, b, c); break; // Punto de ensilladura
                        case 11: drawLine(path, a, b); break;
                        case 12: drawLine(path, d, b); break;
                        case 13: drawLine(path, c, b); break;
                        case 14: drawLine(path, d, c); break;
                    }
                }
            }
        }
        
        // Función auxiliar para dibujar segmentos en escala de celdas
        function drawLine(p, p1, p2) {
            p.moveTo(p1[0] * cellSize, p1[1] * cellSize);
            p.lineTo(p2[0] * cellSize, p2[1] * cellSize);
        }
        
        ctx.save();
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        
        // Dibujar curvas normales (muy sutiles)
        ctx.lineWidth = width < 768 ? 0.5 : 1;
        ctx.strokeStyle = 'rgba(218, 252, 224, 0.15)'; // cr2
        ctx.stroke(normalPaths);
        
        // Dibujar curvas maestras/índice (ligeramente más marcadas)
        ctx.lineWidth = width < 768 ? 1.5 : 2.5;
        ctx.strokeStyle = 'rgba(13, 223, 114, 0.2)'; // cr3
        ctx.stroke(indexPaths);
        
        ctx.restore();
        
        requestAnimationFrame(draw);
    }
    
    requestAnimationFrame(draw);
}
