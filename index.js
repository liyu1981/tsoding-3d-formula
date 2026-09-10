// ============================================================
//  One Formula That Demystifies 3D Graphics
//  Educational Software Renderer — No WebGL
// ============================================================
"use strict";

// --- Canvas Setup ---
var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
var W = canvas.width;
var H = canvas.height;

console.log('[3D] Canvas:', W, 'x', H);

// --- Render State ---
var state = {
    stage: 1,
    showWireframe: true,
    showSolid: false,
    showTextured: false,
    doZSort: false,
    showVertices: true,
    autoRotate: true,
    angleX: 0,
    angleY: 0,
    dz: 1.0,
    explode: 0,
    vs: [],
    fs: [],
    ts: [],
    mouse: { x: -1, y: -1 },
    hoveredFace: -1,
    running: true,
    lastTime: 0,
    fps: 0,
    frameCount: 0,
    fpsAccum: 0,
    texture: null,
};

// --- DOM References ---
var dom = {
    stageButtons: document.querySelectorAll('.stage-btn'),
    pipeline: document.querySelectorAll('.pipe-step'),
    codeTitle: document.getElementById('codeTitle'),
    codeBlock: document.getElementById('codeBlock'),
    stageText: document.getElementById('stageText'),
    modelSelect: document.getElementById('modelSelect'),
    showWireframe: document.getElementById('showWireframe'),
    showSolid: document.getElementById('showSolid'),
    showTextured: document.getElementById('showTextured'),
    doZSort: document.getElementById('doZSort'),
    showVertices: document.getElementById('showVertices'),
    autoRotateBtn: document.getElementById('autoRotateBtn'),
    rotX: document.getElementById('rotX'),
    rotY: document.getElementById('rotY'),
    depthZ: document.getElementById('depthZ'),
    explode: document.getElementById('explode'),
    liveVars: document.getElementById('liveVars'),
    faceInfo: document.getElementById('faceInfo'),
    fpsCounter: document.getElementById('fpsCounter'),
};

// ============================================================
//  Stage Descriptions
// ============================================================
var stageDescriptions = {
    1: {
        title: '\u{1f4d6} Stage 1 \u2014 Vertices',
        desc: 'A 3D object is defined by <b>vertices</b> \u2014 points in 3D space with x, y, z coordinates. Each vertex is just a triplet of numbers. Hover over a vertex to see its position.',
        code: '<span class="cm">// ============================================</span>\n' +
        '<span class="cm">// Stage 1: Vertices</span>\n' +
        '<span class="cm">// A cube has 8 corner points in 3D space</span>\n' +
        '<span class="cm">// ============================================</span>\n' +
        '\n' +
        '<span class="cm">// Get the canvas element and its 2D drawing context</span>\n' +
        '<span class="cm">// ctx is the "pen" that lets us draw on the canvas</span>\n' +
        '<span class="kw">var</span> canvas = document.getElementById(<span class="st">\'game\'</span>);\n' +
        '<span class="kw">var</span> <span class="hl">ctx</span> = canvas.getContext(<span class="st">\'2d\'</span>);<span class="cm"> // &lt;-- this is ctx!</span>\n' +
        '\n' +
        '<span class="kw">var</span> <span class="hl">vs</span> = [\n' +
        '  { x: <span class="num"> 0.25</span>, y: <span class="num"> 0.25</span>, z: <span class="num"> 0.25</span> },  <span class="cm">// v0: front-top-right</span>\n' +
        '  { x: <span class="num">-0.25</span>, y: <span class="num"> 0.25</span>, z: <span class="num"> 0.25</span> },  <span class="cm">// v1: front-top-left</span>\n' +
        '  { x: <span class="num">-0.25</span>, y: <span class="num">-0.25</span>, z: <span class="num"> 0.25</span> },  <span class="cm">// v2: front-bot-left</span>\n' +
        '  { x: <span class="num"> 0.25</span>, y: <span class="num">-0.25</span>, z: <span class="num"> 0.25</span> },  <span class="cm">// v3: front-bot-right</span>\n' +
        '  { x: <span class="num"> 0.25</span>, y: <span class="num"> 0.25</span>, z: <span class="num">-0.25</span> },  <span class="cm">// v4: back-top-right</span>\n' +
        '  { x: <span class="num">-0.25</span>, y: <span class="num"> 0.25</span>, z: <span class="num">-0.25</span> },  <span class="cm">// v5: back-top-left</span>\n' +
        '  { x: <span class="num">-0.25</span>, y: <span class="num">-0.25</span>, z: <span class="num">-0.25</span> },  <span class="cm">// v6: back-bot-left</span>\n' +
        '  { x: <span class="num"> 0.25</span>, y: <span class="num">-0.25</span>, z: <span class="num">-0.25</span> },  <span class="cm">// v7: back-bot-right</span>\n' +
        '];\n' +
        '\n' +
        '<span class="cm">// Each face is a triangle (3 vertex indices)</span>\n' +
        '<span class="kw">var</span> <span class="hl">fs</span> = [\n' +
        '  [<span class="num">0</span>, <span class="num">1</span>, <span class="num">2</span>],  [<span class="num">0</span>, <span class="num">2</span>, <span class="num">3</span>],  <span class="cm">// front face</span>\n' +
        '  [<span class="num">4</span>, <span class="num">5</span>, <span class="num">6</span>],  [<span class="num">4</span>, <span class="num">6</span>, <span class="num">7</span>],  <span class="cm">// back face</span>\n' +
        '  [<span class="num">0</span>, <span class="num">1</span>, <span class="num">5</span>],  [<span class="num">0</span>, <span class="num">5</span>, <span class="num">4</span>],  <span class="cm">// top face</span>\n' +
        '  [<span class="num">3</span>, <span class="num">2</span>, <span class="num">6</span>],  [<span class="num">3</span>, <span class="num">6</span>, <span class="num">7</span>],  <span class="cm">// bottom face</span>\n' +
        '  [<span class="num">1</span>, <span class="num">5</span>, <span class="num">6</span>],  [<span class="num">1</span>, <span class="num">6</span>, <span class="num">2</span>],  <span class="cm">// left face</span>\n' +
        '  [<span class="num">0</span>, <span class="num">4</span>, <span class="num">7</span>],  [<span class="num">0</span>, <span class="num">7</span>, <span class="num">3</span>],  <span class="cm">// right face</span>\n' +
        '];\n' +
        '\n' +
        '<span class="cm">// Draw each vertex as a dot on screen</span>\n' +
        '<span class="kw">function</span> <span class="fn">drawVertex</span>(p, label, highlighted) {\n' +
        '  <span class="kw">var</span> size = highlighted ? <span class="num">10</span> : <span class="num">6</span>;\n' +
        '  ctx.fillStyle = highlighted ? <span class="st">\'#ffff00\'</span> : <span class="st">\'#44ff88\'</span>;\n' +
        '  ctx.beginPath();\n' +
        '  ctx.arc(p.x, p.y, size, <span class="num">0</span>, Math.PI * <span class="num">2</span>);\n' +
        '  ctx.fill();\n' +
        '}',
    },
    2: {
        title: '\u{1f4d6} Stage 2 \u2014 Wireframe',
        desc: 'Vertices are connected by edges to form a wireframe. <b>The One Formula</b> projects 3D points to 2D screen coordinates:',
        code: '<span class="cm">// ============================================</span>\n' +
        '<span class="cm">// Stage 2: Wireframe</span>\n' +
        '<span class="cm">// Connect vertices with lines</span>\n' +
        '<span class="cm">// THE ONE FORMULA: perspective projection</span>\n' +
        '<span class="cm">// ============================================</span>\n' +
        '\n' +
        '<span class="cm">// ctx = canvas 2D rendering context</span>\n' +
        '<span class="cm">// Every drawing call goes through ctx</span>\n' +
        '<span class="cm">// ctx.moveTo()  \u2192 pick up the pen</span>\n' +
        '<span class="cm">// ctx.lineTo()  \u2192 draw a line to point</span>\n' +
        '<span class="cm">// ctx.stroke()  \u2192 actually draw on screen</span>\n' +
        '\n' +
        '<span class="cm">// THE ONE FORMULA</span>\n' +
        '<span class="kw">function</span> <span class="fn">project</span>(v) {\n' +
        '  <span class="kw">return</span> {\n' +
        '    <span class="hl">x: v.x / v.z</span>,   <span class="cm">// divide by depth</span>\n' +
        '    <span class="hl">y: v.y / v.z</span>,   <span class="cm">// things shrink as z grows</span>\n' +
        '  };\n' +
        '}\n' +
        '\n' +
        '<span class="cm">// Rotate around Y axis (sin/cos matrix)</span>\n' +
        '<span class="kw">function</span> <span class="fn">rotateY</span>(v, angle) {\n' +
        '  <span class="kw">var</span> c = Math.cos(angle);\n' +
        '  <span class="kw">var</span> s = Math.sin(angle);\n' +
        '  <span class="kw">return</span> {\n' +
        '    <span class="hl">x: v.x * c + v.z * s</span>,\n' +
        '    y: v.y,\n' +
        '    <span class="hl">z: -v.x * s + v.z * c</span>,\n' +
        '  };\n' +
        '}\n' +
        '\n' +
        '<span class="cm">// Project to screen coordinates</span>\n' +
        '<span class="kw">function</span> <span class="fn">toScreen</span>(p) {\n' +
        '  <span class="kw">var</span> scale = Math.min(W, H) * <span class="num">0.4</span>;\n' +
        '  <span class="kw">return</span> {\n' +
        '    x: W/<span class="num">2</span> + p.x * scale,\n' +
        '    y: H/<span class="num">2</span> - p.y * scale,\n' +
        '  };\n' +
        '}\n' +
        '\n' +
        '<span class="cm">// Draw wireframe: loop faces, draw lines</span>\n' +
        '<span class="kw">for</span> (<span class="kw">var</span> fi = <span class="num">0</span>; fi < fs.length; fi++) {\n' +
        '  <span class="kw">var</span> face = fs[fi];\n' +
        '  <span class="kw">for</span> (<span class="kw">var</span> i = <span class="num">0</span>; i < face.length; i++) {\n' +
        '    <span class="kw">var</span> a = vs[face[i]];\n' +
        '    <span class="kw">var</span> b = vs[face[(i+<span class="num">1</span>) % face.length]];\n' +
        '    <span class="fn">drawLine</span>(<span class="fn">transform</span>(a), <span class="fn">transform</span>(b));\n' +
        '  }\n' +
        '}',
    },
    3: {
        title: '\u{1f4d6} Stage 3 \u2014 Solid Fill',
        desc: 'Triangles are filled with color using <b>rasterization</b>. The canvas 2D API handles pixel filling. No depth sorting yet \u2014 triangles may overlap incorrectly.',
        code: '<span class="cm">// ============================================</span>\n' +
        '<span class="cm">// Stage 3: Solid Fill</span>\n' +
        '<span class="cm">// Fill triangles with color</span>\n' +
        '<span class="cm">// ctx is the canvas drawing "pen"</span>\n' +
        '<span class="cm">// ============================================</span>\n' +
        '\n' +
        '<span class="cm">// ctx.fill() fills the shape with color</span>\n' +
        '<span class="cm">// ctx.stroke() draws the outline</span>\n' +
        '<span class="cm">// Both use the current path (beginPath \u2192 moveTo/lineTo)</span>\n' +
        '\n' +
        '<span class="kw">function</span> <span class="fn">fillTriangle</span>(p0, p1, p2, color) {\n' +
        '  ctx.fillStyle = color; <span class="cm">// set fill color</span>\n' +
        '  ctx.beginPath();\n' +
        '  ctx.moveTo(<span class="hl">p0.x</span>, <span class="hl">p0.y</span>);\n' +
        '  ctx.lineTo(<span class="hl">p1.x</span>, <span class="hl">p1.y</span>);\n' +
        '  ctx.lineTo(<span class="hl">p2.x</span>, <span class="hl">p2.y</span>);\n' +
        '  ctx.closePath();\n' +
        '  ctx.fill();  <span class="cm">// canvas rasterizes it!</span>\n' +
        '}\n' +
        '\n' +
        '<span class="cm">// Unique color per face</span>\n' +
        '<span class="kw">function</span> <span class="fn">faceColor</span>(index, total, alpha) {\n' +
        '  <span class="kw">var</span> hue = (index / total) * <span class="num">360</span>;<span class="cm"> // rainbow!</span>\n' +
        '  <span class="kw">return</span> <span class="st">\'hsla(\'</span> + hue + <span class="st">\', 50%, 40%, \'</span> + alpha + <span class="st">\')\'</span>;<span class="cm"> // HSL color</span>\n' +
        '}\n' +
        '\n' +
        '<span class="cm">// Draw solid faces (no z-sort yet!)</span>\n' +
        '<span class="kw">for</span> (<span class="kw">var</span> ri = <span class="num">0</span>; ri < renderList.length; ri++) {\n' +
        '  <span class="kw">var</span> item = renderList[ri];\n' +
        '  <span class="fn">fillTriangle</span>(\n' +
        '    item.screenVerts[<span class="num">0</span>],\n' +
        '    item.screenVerts[<span class="num">1</span>],\n' +
        '    item.screenVerts[<span class="num">2</span>],\n' +
        '    <span class="fn">faceColor</span>(item.faceIndex, totalFaces, <span class="num">0.65</span>)\n' +
        '  );\n' +
        '}',
    },
    4: {
        title: '\u{1f4d6} Stage 4 \u2014 Z-Sort (Painter\'s Algorithm)',
        desc: 'To handle overlapping, triangles are sorted by <b>depth (z-value)</b> and drawn back-to-front. The <b>Painter\'s Algorithm</b>: paint distant things first, close things on top.',
        code: '<span class="cm">// ============================================</span>\n' +
        '<span class="cm">// Stage 4: Z-Sort (Painter\'s Algorithm)</span>\n' +
        '<span class="cm">// Sort triangles back-to-front before drawing</span>\n' +
        '<span class="cm">// ============================================</span>\n' +
        '\n' +
        '<span class="cm">// ctx draws on the HTML canvas element</span>\n' +
        '<span class="cm">// ctx.fillRect(x, y, w, h) \u2192 fills a rectangle</span>\n' +
        '<span class="cm">// ctx.beginPath() starts a new shape</span>\n' +
        '<span class="cm">// ctx.fill() fills that shape</span>\n' +
        '<span class="cm">// Last thing drawn appears ON TOP of earlier things</span>\n' +
        '\n' +
        '<span class="cm">// Step 1: Transform all vertices to 3D space</span>\n' +
        '<span class="kw">for</span> (<span class="kw">var</span> fi = <span class="num">0</span>; fi < fs.length; fi++) {\n' +
        '  <span class="kw">var</span> face = fs[fi];\n' +
        '  <span class="kw">var</span> verts3d = face.map(<span class="kw">function</span>(vi) {\n' +
        '    <span class="kw">return</span> <span class="fn">transform3D</span>(vs[vi]);\n' +
        '  });\n' +
        '  <span class="cm">// Step 2: Compute average Z for depth</span>\n' +
        '  <span class="kw">var</span> <span class="hl">avgZ</span> = (verts3d[<span class="num">0</span>].z + verts3d[<span class="num">1</span>].z + verts3d[<span class="num">2</span>].z) / <span class="num">3</span>;<span class="cm"> // THE KEY VALUE</span>\n' +
        '  renderList.push({ faceIndex: fi, verts3d: verts3d, avgZ: avgZ });\n' +
        '}\n' +
        '\n' +
        '<span class="cm">// Step 3: Sort by depth (back to front)</span>\n' +
        '<span class="cm">// Largest Z = farthest away = draw first</span>\n' +
        'renderList.sort(<span class="kw">function</span>(a, b) {\n' +
        '  <span class="kw">return</span> <span class="hl">b.avgZ - a.avgZ</span>;<span class="cm"> // DESCENDING order</span>\n' +
        '});\n' +
        '\n' +
        '<span class="cm">// Step 4: Draw in sorted order</span>\n' +
        '<span class="cm">// Farthest first, closest last (on top)</span>\n' +
        '<span class="kw">for</span> (<span class="kw">var</span> ri = <span class="num">0</span>; ri < renderList.length; ri++) {\n' +
        '  <span class="kw">var</span> item = renderList[ri];\n' +
        '  <span class="fn">fillTriangle</span>(item.screenVerts[<span class="num">0</span>],\n' +
        '    item.screenVerts[<span class="num">1</span>], item.screenVerts[<span class="num">2</span>],\n' +
        '    <span class="fn">faceColor</span>(item.faceIndex, totalFaces, <span class="num">0.65</span>));\n' +
        '}',
    },
    5: {
        title: '\u{1f4d6} Stage 5 \u2014 Texture Mapping',
        desc: '<b>The One Formula:</b> Map a 2D image onto 3D triangles. UV coordinates map texture pixels to screen pixels via an affine matrix transform.',
        code: '<span class="cm">// ============================================</span>\n' +
        '<span class="cm">// Stage 5: Texture Mapping</span>\n' +
        '<span class="cm">// Map a 2D image onto 3D triangles</span>\n' +
        '<span class="cm">// ============================================</span>\n' +
        '\n' +
        '<span class="cm">// ctx.drawImage(img, x, y) \u2192 draws an image on canvas</span>\n' +
        '<span class="cm">// ctx.transform(a,b,c,d,e,f) \u2192 warps how it draws</span>\n' +
        '<span class="cm">// ctx.save() / ctx.restore() \u2192 save/restore ctx state</span>\n' +
        '<span class="cm">// ctx.clip() \u2192 restrict drawing to current shape</span>\n' +
        '\n' +
        '\n' +
        '<span class="cm">// Each face has UV coordinates</span>\n' +
        '<span class="cm">// (u,v) maps to texture image pixel</span>\n' +
        '<span class="kw">var</span> <span class="hl">ts</span> = [\n' +
        '  [ {u:<span class="num">1</span>,v:<span class="num">0</span>}, {u:<span class="num">0</span>,v:<span class="num">0</span>}, {u:<span class="num">0</span>,v:<span class="num">1</span>} ],  <span class="cm">// face 0</span>\n' +
        '  [ {u:<span class="num">1</span>,v:<span class="num">0</span>}, {u:<span class="num">0</span>,v:<span class="num">1</span>}, {u:<span class="num">1</span>,v:<span class="num">1</span>} ],  <span class="cm">// face 1</span>\n' +
        '  <span class="cm">// ... one UV triplet per triangle</span>\n' +
        '];\n' +
        '\n' +
        '<span class="cm">// Affine texture transform</span>\n' +
        '<span class="cm">// Solve: a*u + c*v + e = screen_x</span>\n' +
        '<span class="cm">//        b*u + d*v + f = screen_y</span>\n' +
        '\n' +
        '<span class="kw">function</span> <span class="fn">texturedTriangle</span>(v0, v1, v2, img) {\n' +
        '  <span class="kw">var</span> x0=v0.x, y0=v0.y, x1=v1.x, y1=v1.y, x2=v2.x, y2=v2.y;\n' +
        '  <span class="kw">var</span> u0=v0.u*img.width,  v0t=v0.v*img.height;\n' +
        '  <span class="kw">var</span> u1=v1.u*img.width,  v1t=v1.v*img.height;\n' +
        '  <span class="kw">var</span> u2=v2.u*img.width,  v2t=v2.v*img.height;\n' +
        '\n' +
        '  <span class="cm">// Clip to triangle shape</span>\n' +
        '  ctx.save();\n' +
        '  ctx.beginPath();\n' +
        '  ctx.moveTo(x0, y0);\n' +
        '  ctx.lineTo(x1, y1);\n' +
        '  ctx.lineTo(x2, y2);\n' +
        '  ctx.closePath();\n' +
        '  ctx.clip();\n' +
        '\n' +
        '  <span class="cm">// Solve the 6 coefficients</span>\n' +
        '  <span class="kw">var</span> delta = u0*(v1t-v2t) + u1*(v2t-v0t) + u2*(v0t-v1t);\n' +
        '  <span class="kw">var</span> <span class="hl">a</span> = (x0*(v1t-v2t) + x1*(v2t-v0t) + x2*(v0t-v1t)) / delta;\n' +
        '  <span class="kw">var</span> <span class="hl">b</span> = (y0*(v1t-v2t) + y1*(v2t-v0t) + y2*(v0t-v1t)) / delta;\n' +
        '  <span class="kw">var</span> <span class="hl">c</span> = (x0*(u2-u1) + x1*(u0-u2) + x2*(u1-u0)) / delta;\n' +
        '  <span class="kw">var</span> <span class="hl">d</span> = (y0*(u2-u1) + y1*(u0-u2) + y2*(u1-u0)) / delta;\n' +
        '  <span class="kw">var</span> <span class="hl">e</span> = (x0*(u1*v2t-u2*v1t) + x1*(u2*v0t-u0*v2t) + x2*(u0*v1t-u1*v0t)) / delta;\n' +
        '  <span class="kw">var</span> <span class="hl">f</span> = (y0*(u1*v2t-u2*v1t) + y1*(u2*v0t-u0*v2t) + y2*(u0*v1t-u1*v0t)) / delta;\n' +
        '\n' +
        '  <span class="cm">// Apply transform and draw texture</span>\n' +
        '  ctx.transform(a, b, c, d, e, f);\n' +
        '  ctx.drawImage(img, <span class="num">0</span>, <span class="num">0</span>);\n' +
        '  ctx.restore();\n' +
        '}',
    },
};

// ============================================================
//  Model Loading
// ============================================================
function loadModel(name) {
    console.log('[3D] Loading model:', name);
    if (name === 'cube' && typeof cube_vs !== 'undefined') {
        state.vs = cube_vs.map(function(v) { return {x:v.x, y:v.y, z:v.z}; });
        state.fs = cube_fs.map(function(f) { return f.slice(); });
        state.ts = cube_ts.map(function(face) {
            return face.map(function(t) { return {u:t.u, v:t.v}; });
        });
    } else if (name === 'penger' && typeof penger_vs !== 'undefined') {
        state.vs = penger_vs.map(function(v) { return {x:v.x, y:v.y, z:v.z}; });
        state.fs = penger_fs.map(function(f) { return f.slice(); });
        state.ts = state.fs.map(function() {
            return [
                { u: 1, v: 0 },
                { u: 0, v: 0 },
                { u: 0.5, v: 1 },
            ];
        });
    } else {
        console.warn('[3D] Model not found:', name);
        return;
    }
    state.hoveredFace = -1;
    dom.faceInfo.textContent = 'Hover over a face to inspect it';
    console.log('[3D] Model loaded:', state.vs.length, 'vertices,', state.fs.length, 'faces');
}

// ============================================================
//  Load Texture from URL
// ============================================================
function loadTexture(url) {
    return new Promise(function(resolve) {
        var img = new Image();
        img.onload = function() {
            console.log('[3D] Texture loaded:', url);
            resolve(img);
        };
        img.onerror = function() {
            console.warn('[3D] Failed to load texture:', url, '- using fallback');
            resolve(createFallbackTexture());
        };
        img.src = url;
    });
}

function createFallbackTexture() {
    var tc = document.createElement('canvas');
    tc.width = 64;
    tc.height = 64;
    var tctx = tc.getContext('2d');
    tctx.fillStyle = '#336699';
    tctx.fillRect(0, 0, 64, 64);
    tctx.strokeStyle = '#fff';
    tctx.lineWidth = 2;
    tctx.strokeRect(4, 4, 56, 56);
    var img = new Image();
    img.src = tc.toDataURL();
    return img;
}

// ============================================================
//  3D Math Functions
// ============================================================

function rotateX(v, angle) {
    var c = Math.cos(angle);
    var s = Math.sin(angle);
    return {
        x: v.x,
        y: v.y * c - v.z * s,
        z: v.y * s + v.z * c,
    };
}

function rotateY(v, angle) {
    var c = Math.cos(angle);
    var s = Math.sin(angle);
    return {
        x: v.x * c + v.z * s,
        y: v.y,
        z: -v.x * s + v.z * c,
    };
}

function translateZ(v, dz) {
    return { x: v.x, y: v.y, z: v.z + dz };
}

// THE ONE FORMULA: perspective projection
function project(v) {
    return {
        x: v.x / v.z,
        y: v.y / v.z,
    };
}

// Map from normalized device coords (-1..1) to screen pixels
function toScreen(p) {
    var scale = Math.min(W, H) * 0.4;
    return {
        x: W / 2 + p.x * scale,
        y: H / 2 - p.y * scale,
    };
}

// Full transform pipeline
function transform(v) {
    var r = v;
    r = rotateX(r, state.angleX);
    r = rotateY(r, state.angleY);
    if (state.angleZ) r = rotateZ(r, state.angleZ);
    r = translateZ(r, state.dz);
    return toScreen(project(r));
}

// Get transformed 3D vertex (for depth sorting)
function transform3D(v) {
    var r = v;
    r = rotateX(r, state.angleX);
    r = rotateY(r, state.angleY);
    if (state.angleZ) r = rotateZ(r, state.angleZ);
    r = translateZ(r, state.dz);
    return r;
}

// Z-axis rotation
function rotateZ(v, angle) {
    var c = Math.cos(angle);
    var s = Math.sin(angle);
    return {
        x: v.x * c - v.y * s,
        y: v.x * s + v.y * c,
        z: v.z,
    };
}

// ============================================================
//  Drawing Primitives
// ============================================================

function drawVertex(p, label, highlighted) {
    var size = highlighted ? 10 : 6;
    ctx.fillStyle = highlighted ? '#ffff00' : '#44ff88';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (label !== undefined) {
        ctx.fillStyle = highlighted ? '#ffff00' : '#88ccaa';
        ctx.font = '11px monospace';
        ctx.fillText(label, p.x + 8, p.y - 8);
    }
}

function drawLine(p1, p2, color, width) {
    ctx.strokeStyle = color || '#44ff88';
    ctx.lineWidth = width || 2;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}

function fillTriangle(p0, p1, p2, color) {
    ctx.fillStyle = color || 'rgba(50,120,200,0.6)';
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.closePath();
    ctx.fill();
}

function texturedTriangle(v0, v1, v2, img) {
    if (!img || !img.width) return;
    var x0 = v0.x, y0 = v0.y;
    var x1 = v1.x, y1 = v1.y;
    var x2 = v2.x, y2 = v2.y;
    var u0 = v0.u * img.width;
    var v0t = v0.v * img.height;
    var u1 = v1.u * img.width;
    var v1t = v1.v * img.height;
    var u2 = v2.u * img.width;
    var v2t = v2.v * img.height;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.clip();

    var delta = u0 * (v1t - v2t) + u1 * (v2t - v0t) + u2 * (v0t - v1t);
    if (Math.abs(delta) < 0.001) { ctx.restore(); return; }
    var a = (x0*(v1t-v2t) + x1*(v2t-v0t) + x2*(v0t-v1t)) / delta;
    var b = (y0*(v1t-v2t) + y1*(v2t-v0t) + y2*(v0t-v1t)) / delta;
    var c = (x0*(u2-u1) + x1*(u0-u2) + x2*(u1-u0)) / delta;
    var d = (y0*(u2-u1) + y1*(u0-u2) + y2*(u1-u0)) / delta;
    var e = (x0*(u1*v2t-u2*v1t) + x1*(u2*v0t-u0*v2t) + x2*(u0*v1t-u1*v0t)) / delta;
    var f = (y0*(u1*v2t-u2*v1t) + y1*(u2*v0t-u0*v2t) + y2*(u0*v1t-u1*v0t)) / delta;

    ctx.transform(a, b, c, d, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
}

// ============================================================
//  Point-in-Triangle Test
// ============================================================

function sign(px, py, x1, y1, x2, y2) {
    return (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);
}

function pointInTriangle(px, py, ax, ay, bx, by, cx, cy) {
    var d1 = sign(px, py, ax, ay, bx, by);
    var d2 = sign(px, py, bx, by, cx, cy);
    var d3 = sign(px, py, cx, cy, ax, ay);
    var hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
    var hasPos = d1 > 0 || d2 > 0 || d3 > 0;
    return !(hasNeg && hasPos);
}

// ============================================================
//  Face color palette
// ============================================================
function faceColor(index, total, alpha) {
    var hue = (index / total) * 360;
    return 'hsla(' + hue + ', 50%, 40%, ' + (alpha || 0.7) + ')';
}

// ============================================================
//  Explode offset
// ============================================================
function getFaceCentroid(face) {
    var cx = 0, cy = 0, cz = 0;
    for (var i = 0; i < face.length; i++) {
        var v = state.vs[face[i]];
        cx += v.x; cy += v.y; cz += v.z;
    }
    var n = face.length;
    return { x: cx/n, y: cy/n, z: cz/n };
}

function getExplodedVertex(v, faceIndex) {
    if (state.explode <= 0) return v;
    var face = state.fs[faceIndex];
    var centroid = getFaceCentroid(face);
    var factor = state.explode / 100;
    return {
        x: v.x + (v.x - centroid.x) * factor,
        y: v.y + (v.y - centroid.y) * factor,
        z: v.z + (v.z - centroid.z) * factor,
    };
}

// ============================================================
//  Main Render Frame
// ============================================================
function render() {
    // Clear
    ctx.fillStyle = '#0a0a12';
    ctx.fillRect(0, 0, W, H);

    var vs = state.vs;
    var fs = state.fs;
    var ts = state.ts;
    var stage = state.stage;
    var totalFaces = fs.length;

    if (totalFaces === 0) {
        ctx.fillStyle = '#555';
        ctx.font = '18px sans-serif';
        ctx.fillText('No model loaded. Select a model from the sidebar.', 100, H/2);
        return;
    }

    // Build render list: transform each face
    var renderList = [];

    for (var fi = 0; fi < fs.length; fi++) {
        var face = fs[fi];
        var verts3d = [];
        for (var vi = 0; vi < face.length; vi++) {
            var v = vs[face[vi]];
            var ev = getExplodedVertex(v, fi);
            verts3d.push(transform3D(ev));
        }

        // Average z for sorting
        var avgZ = (verts3d[0].z + verts3d[1].z + verts3d[2].z) / 3;

        // Project to screen
        var screenVerts = [];
        for (var si = 0; si < verts3d.length; si++) {
            screenVerts.push(toScreen(project(verts3d[si])));
        }

        renderList.push({
            faceIndex: fi,
            verts3d: verts3d,
            screenVerts: screenVerts,
            avgZ: avgZ,
            faceIndices: face,
        });
    }

    // Z-sort if enabled (painter's algorithm: back to front)
    if (state.doZSort) {
        renderList.sort(function(a, b) { return b.avgZ - a.avgZ; });
    }

    // --- Draw solid / textured fills ---
    if (state.showSolid || state.showTextured) {
        for (var ri = 0; ri < renderList.length; ri++) {
            var item = renderList[ri];
            var p0 = item.screenVerts[0];
            var p1 = item.screenVerts[1];
            var p2 = item.screenVerts[2];

            if (state.showTextured && stage >= 5 && state.texture) {
                var faceT = ts[item.faceIndex];
                if (faceT) {
                    texturedTriangle(
                        { x: p0.x, y: p0.y, u: faceT[0].u, v: faceT[0].v },
                        { x: p1.x, y: p1.y, u: faceT[1].u, v: faceT[1].v },
                        { x: p2.x, y: p2.y, u: faceT[2].u, v: faceT[2].v },
                        state.texture
                    );
                }
            } else if (state.showSolid) {
                fillTriangle(p0, p1, p2, faceColor(item.faceIndex, totalFaces, 0.65));
            }
        }
    }

    // --- Draw wireframe ---
    if (state.showWireframe && stage >= 2) {
        for (var ri2 = 0; ri2 < renderList.length; ri2++) {
            var item2 = renderList[ri2];
            var wp0 = item2.screenVerts[0];
            var wp1 = item2.screenVerts[1];
            var wp2 = item2.screenVerts[2];
            var isHovered = (item2.faceIndex === state.hoveredFace);
            var lineColor = isHovered ? '#ffff00' : '#44ff88';
            var lineWidth = isHovered ? 3 : 1.5;

            drawLine(wp0, wp1, lineColor, lineWidth);
            drawLine(wp1, wp2, lineColor, lineWidth);
            drawLine(wp2, wp0, lineColor, lineWidth);
        }
    }

    // --- Draw vertices ---
    if (state.showVertices && stage >= 1) {
        var drawn = {};
        for (var fi3 = 0; fi3 < fs.length; fi3++) {
            var face3 = fs[fi3];
            for (var vi3 = 0; vi3 < face3.length; vi3++) {
                var vIdx = face3[vi3];
                if (drawn[vIdx]) continue;
                drawn[vIdx] = true;

                var vv = vs[vIdx];
                var evv = getExplodedVertex(vv, fi3);
                var sp = toScreen(project(transform3D(evv)));

                var dx = sp.x - state.mouse.x;
                var dy = sp.y - state.mouse.y;
                var dist = Math.sqrt(dx*dx + dy*dy);
                var highlighted = dist < 15;

                if (stage <= 2) {
                    drawVertex(sp, vIdx, highlighted);
                } else {
                    drawVertex(sp, undefined, highlighted);
                }
            }
        }
    }

    // --- Hover highlight ---
    if (state.hoveredFace >= 0 && !state.autoRotate) {
        var hItem = null;
        for (var hi = 0; hi < renderList.length; hi++) {
            if (renderList[hi].faceIndex === state.hoveredFace) {
                hItem = renderList[hi];
                break;
            }
        }
        if (hItem) {
            var hp0 = hItem.screenVerts[0];
            var hp1 = hItem.screenVerts[1];
            var hp2 = hItem.screenVerts[2];
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(hp0.x, hp0.y);
            ctx.lineTo(hp1.x, hp1.y);
            ctx.lineTo(hp2.x, hp2.y);
            ctx.closePath();
            ctx.fillStyle = 'rgba(255, 255, 0, 0.15)';
            ctx.fill();
            ctx.strokeStyle = '#ffff00';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
        }
    }


    // Update live variables
    updateLiveVars();
}

// ============================================================
//  Hover Detection
// ============================================================

function updateHover(mx, my) {
    state.mouse = { x: mx, y: my };
    state.hoveredFace = -1;

    if (state.autoRotate) {
        dom.faceInfo.textContent = 'Pause rotation to inspect faces';
        return;
    }

    var fs = state.fs;
    var vs = state.vs;

    for (var fi = fs.length - 1; fi >= 0; fi--) {
        var face = fs[fi];
        var sp = [];
        for (var vi = 0; vi < face.length; vi++) {
            var v = vs[face[vi]];
            var ev = getExplodedVertex(v, fi);
            sp.push(toScreen(project(transform3D(ev))));
        }

        if (pointInTriangle(mx, my, sp[0].x, sp[0].y, sp[1].x, sp[1].y, sp[2].x, sp[2].y)) {
            state.hoveredFace = fi;
            showFaceInfo(fi);
            return;
        }
    }

    dom.faceInfo.textContent = 'Hover over a face to inspect it';
}

function showFaceInfo(fi) {
    var face = state.fs[fi];
    var faceT = state.ts[fi];
    var info = 'Face #' + fi + '  (' + face.length + ' vertices)\n';
    info += '\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n';
    for (var i = 0; i < face.length; i++) {
        var vi = face[i];
        var v = state.vs[vi];
        var uv = faceT ? faceT[i] : { u: 0, v: 0 };
        info += 'v' + vi + ': (' + v.x.toFixed(3) + ', ' + v.y.toFixed(3) + ', ' + v.z.toFixed(3) + ')\n';
        info += '     uv: (' + uv.u.toFixed(2) + ', ' + uv.v.toFixed(2) + ')\n';
    }
    dom.faceInfo.textContent = info;
}

// ============================================================
//  Live Variables Display
// ============================================================

function updateLiveVars() {
    var ax = state.angleX;
    var ay = state.angleY;
    var dz = state.dz;
    var cosA = Math.cos(ax);
    var sinA = Math.sin(ax);
    var cosB = Math.cos(ay);
    var sinB = Math.sin(ay);

    var az = state.angleZ || 0;
    dom.liveVars.innerHTML =
        '<span class="var-name">angle_x</span>  <span class="var-eq">=</span> <span class="var-val">' + ax.toFixed(2) + '</span> <span class="var-comment">// ' + (ax * 180 / Math.PI).toFixed(1) + '\u00b0</span><br>' +
        '<span class="var-name">angle_y</span>  <span class="var-eq">=</span> <span class="var-val">' + ay.toFixed(2) + '</span> <span class="var-comment">// ' + (ay * 180 / Math.PI).toFixed(1) + '\u00b0</span><br>' +
        '<span class="var-name">angle_z</span>  <span class="var-eq">=</span> <span class="var-val">' + az.toFixed(2) + '</span> <span class="var-comment">// ' + (az * 180 / Math.PI).toFixed(1) + '\u00b0</span><br>' +
        '<span class="var-name">dz</span>       <span class="var-eq">=</span> <span class="var-val">' + dz.toFixed(2) + '</span><br>' +
        '<span class="var-name">cos(x)</span>   <span class="var-eq">=</span> <span class="var-val">' + cosA.toFixed(3) + '</span><br>' +
        '<span class="var-name">sin(x)</span>   <span class="var-eq">=</span> <span class="var-val">' + sinA.toFixed(3) + '</span><br>' +
        '<span class="var-name">cos(y)</span>   <span class="var-eq">=</span> <span class="var-val">' + cosB.toFixed(3) + '</span><br>' +
        '<span class="var-name">sin(y)</span>   <span class="var-eq">=</span> <span class="var-val">' + sinB.toFixed(3) + '</span><br>' +
        '<span class="var-name">explode</span>  <span class="var-eq">=</span> <span class="var-val">' + (state.explode/100).toFixed(2) + '</span><br>' +
        '<span class="var-name">faces</span>    <span class="var-eq">=</span> <span class="var-val">' + state.fs.length + '</span><br>' +
        '<span class="var-name">vertices</span> <span class="var-eq">=</span> <span class="var-val">' + state.vs.length + '</span><br>' +
        '<br>' +
        '<span class="var-comment">// Rotation matrix (X axis):</span><br>' +
        '<span class="var-comment">// x\' = x</span><br>' +
        '<span class="var-comment">// y\' = y\u00b7cos(a) - z\u00b7sin(a)</span><br>' +
        '<span class="var-comment">// z\' = y\u00b7sin(a) + z\u00b7cos(a)</span><br>' +
        '<br>' +
        '<span class="var-comment">// THE FORMULA (projection):</span><br>' +
        '<span class="var-comment">// screen_x = x\' / z\'</span><br>' +
        '<span class="var-comment">// screen_y = y\' / z\'</span>';
}

// ============================================================
//  Animation Loop
// ============================================================

var AUTO_ROTATE_SPEED = 0.8;

function animate(time) {
    if (!state.running) return;

    var dt = (time - state.lastTime) / 1000;
    if (dt > 0.1) dt = 0.016; // cap delta time
    state.lastTime = time;

    // FPS counter
    state.frameCount++;
    state.fpsAccum += dt;
    if (state.fpsAccum >= 0.5) {
        state.fps = Math.round(state.frameCount / state.fpsAccum);
        dom.fpsCounter.textContent = 'FPS: ' + state.fps;
        state.frameCount = 0;
        state.fpsAccum = 0;
    }

    // Auto-rotate
    if (state.autoRotate) {
        state.angleX += AUTO_ROTATE_SPEED * dt;
        state.angleY += AUTO_ROTATE_SPEED * 0.7 * dt;

        dom.rotX.value = Math.round(((state.angleX % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
        dom.rotY.value = Math.round(((state.angleY % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
    }

    try {
        render();
    } catch(e) {
        console.error('[3D] Render error:', e);
    }

    requestAnimationFrame(animate);
}

// ============================================================
//  Stage Switching
// ============================================================

function setStage(n) {
    console.log('[3D] Setting stage:', n);
    state.stage = n;

    // Update stage buttons
    for (var i = 0; i < dom.stageButtons.length; i++) {
        var btn = dom.stageButtons[i];
        btn.classList.toggle('active', parseInt(btn.getAttribute('data-stage')) === n);
    }

    // Update pipeline indicators
    for (var j = 0; j < dom.pipeline.length; j++) {
        var step = dom.pipeline[j];
        var s = parseInt(step.getAttribute('data-step'));
        step.classList.toggle('active', s <= n);
    }

    // Update code panel
    var desc = stageDescriptions[n];
    dom.codeTitle.textContent = desc.title;
    dom.stageText.innerHTML = desc.desc;
    dom.codeBlock.innerHTML = desc.code;

    // Auto-set render toggles based on stage
    switch (n) {
        case 1:
            setToggles(true, false, false, false, true);
            break;
        case 2:
            setToggles(true, false, false, false, true);
            break;
        case 3:
            setToggles(true, true, false, false, false);
            break;
        case 4:
            setToggles(true, true, false, true, false);
            break;
        case 5:
            setToggles(true, false, true, true, false);
            break;
    }
}

function setToggles(wireframe, solid, textured, zsort, vertices) {
    dom.showWireframe.checked = wireframe;
    dom.showSolid.checked = solid;
    dom.showTextured.checked = textured;
    dom.doZSort.checked = zsort;
    dom.showVertices.checked = vertices;

    state.showWireframe = wireframe;
    state.showSolid = solid;
    state.showTextured = textured;
    state.doZSort = zsort;
    state.showVertices = vertices;
}

// ============================================================
//  Event Listeners
// ============================================================

// Stage buttons
for (var si = 0; si < dom.stageButtons.length; si++) {
    (function(btn) {
        btn.addEventListener('click', function() {
            setStage(parseInt(btn.getAttribute('data-stage')));
        });
    })(dom.stageButtons[si]);
}

// Helper: safe addEventListener
function on(el, evt, fn) { if (el) el.addEventListener(evt, fn); }

// Render toggles
on(dom.showWireframe, 'change', function(e) { state.showWireframe = e.target.checked; });
on(dom.showSolid, 'change', function(e) { state.showSolid = e.target.checked; });
on(dom.showTextured, 'change', function(e) { state.showTextured = e.target.checked; });
on(dom.doZSort, 'change', function(e) { state.doZSort = e.target.checked; });
on(dom.showVertices, 'change', function(e) { state.showVertices = e.target.checked; });

// Auto rotate button
function updateAutoRotateBtn() {
    if (dom.autoRotateBtn) {
        dom.autoRotateBtn.textContent = state.autoRotate ? 'Stop Rotate' : 'Auto Rotate';
    }
}
on(dom.autoRotateBtn, 'click', function() {
    state.autoRotate = !state.autoRotate;
    updateAutoRotateBtn();
});

// Model selector
on(dom.modelSelect, 'change', function(e) {
    loadModel(e.target.value);
});

// Sliders
on(dom.rotX, 'input', function(e) {
    if (!state.autoRotate) {
        state.angleX = e.target.value / 100;
    }
});
on(dom.rotY, 'input', function(e) {
    if (!state.autoRotate) {
        state.angleY = e.target.value / 100;
    }
});
on(dom.depthZ, 'input', function(e) {
    state.dz = e.target.value / 100;
});
on(dom.explode, 'input', function(e) {
    state.explode = parseFloat(e.target.value);
});

// Mouse drag to rotate
var drag = { active: false, lastX: 0, lastY: 0 };
canvas.addEventListener('mousedown', function(e) {
    drag.active = true;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    canvas.style.cursor = 'grabbing';
});
document.addEventListener('mousemove', function(e) {
    if (!drag.active) return;
    var dx = e.clientX - drag.lastX;
    var dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    state.angleY += dx * 0.005;
    state.angleX += dy * 0.005;
    dom.rotX.value = Math.round(((state.angleX % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
    dom.rotY.value = Math.round(((state.angleY % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
});
document.addEventListener('mouseup', function() {
    drag.active = false;
    canvas.style.cursor = 'crosshair';
});

// Mouse hover for face inspection
canvas.addEventListener('mousemove', function(e) {
    if (drag.active) return;
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    var mx = (e.clientX - rect.left) * scaleX;
    var my = (e.clientY - rect.top) * scaleY;
    updateHover(mx, my);
});

canvas.addEventListener('mouseleave', function() {
    state.mouse = { x: -1, y: -1 };
    state.hoveredFace = -1;
    dom.faceInfo.textContent = 'Hover over a face to inspect it';
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key >= '1' && e.key <= '5') {
        setStage(parseInt(e.key));
    } else if (e.key === 'r' || e.key === 'R') {
        state.autoRotate = !state.autoRotate;
        updateAutoRotateBtn();
    } else if (e.key === 'ArrowLeft') {
        if (e.shiftKey) {
            state.angleZ = (state.angleZ || 0) - 0.05;
        } else {
            state.angleX -= 0.05;
            dom.rotX.value = Math.round(((state.angleX % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
        }
    } else if (e.key === 'ArrowRight') {
        if (e.shiftKey) {
            state.angleZ = (state.angleZ || 0) + 0.05;
        } else {
            state.angleX += 0.05;
            dom.rotX.value = Math.round(((state.angleX % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
        }
    } else if (e.key === 'ArrowUp') {
        state.angleY -= 0.05;
        dom.rotY.value = Math.round(((state.angleY % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
    } else if (e.key === 'ArrowDown') {
        state.angleY += 0.05;
        dom.rotY.value = Math.round(((state.angleY % (Math.PI*2)) + Math.PI*2) % (Math.PI*2) * 100);
    }
});

// ============================================================
//  Init
// ============================================================

function init() {
    console.log('[3D] Initializing...');

    // Load texture
    loadTexture('nggyu.jpg').then(function(texture) {
        state.texture = texture;
        console.log('[3D] Texture loaded');

        // Load default model
        loadModel('cube');

        // Set initial stage
        setStage(1);
        updateAutoRotateBtn();

        // Start render loop
        state.lastTime = performance.now();
        console.log('[3D] Starting animation loop');
        requestAnimationFrame(animate);
    }).catch(function(err) {
        console.error('[3D] Init error:', err);
        // Try to start anyway
        loadModel('cube');
        setStage(1);
        state.lastTime = performance.now();
        requestAnimationFrame(animate);
    });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
