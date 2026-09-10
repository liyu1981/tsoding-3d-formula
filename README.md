# One Formula That Demystifies 3D Graphics — Interactive Educational Demo

> **Live Demo:** [https://tsoding-formula.vercel.app](https://tsoding-formula.vercel.app)

![Demo Screenshot](https://raw.githubusercontent.com/liyu1981/tsoding-3d-formula/main/imgs/demo-screenshot.png)

## What Is This?

This is an **interactive educational demo** that teaches how 3D graphics work from scratch — using nothing but pure JavaScript and the HTML Canvas 2D API. No WebGL, no Three.js, no libraries, no build tools. Just the raw math that powers every 3D engine.

Originally inspired by [Tsoding's YouTube video "One Formula That Demystifies 3D Graphics"](https://www.youtube.com/watch?v=qjWkNZ0SXfo), this project takes the source code from that video and transforms it into a **hands-on learning experience**.

## What It Visualizes

The demo renders a **3D cube** (and an optional complex penguin model) entirely in software, showing every step of the 3D rendering pipeline:

- **Vertices** — 8 corner points defined as (x, y, z) coordinates in 3D space
- **Wireframe** — Lines connecting vertices, projected onto a 2D screen using perspective division
- **Solid Fill** — Triangles filled with color using canvas rasterization
- **Z-Sort** — The Painter's Algorithm sorting triangles back-to-front for correct overlap
- **Texture Mapping** — Affine texture transform mapping a 2D image onto 3D triangles

The core formula behind it all is beautifully simple:

```
screen_x = x / z
screen_y = y / z
```

Divide a 3D point's x and y by its depth (z), and you get a 2D projection where distant objects naturally appear smaller. This single idea is the foundation of all 3D computer graphics.

## What's Beyond the Original Video

The original Tsoding video presents the code as a walkthrough. This educational demo goes further:

| Feature | Original Video | This Demo |
|---------|---------------|-----------|
| 5 progressive render stages | Linear walkthrough | Click through any stage instantly |
| Full source code per stage | Video narration | Syntax-highlighted code displayed side-by-side with the canvas |
| Interactive controls | None | Model switcher, rotation sliders, explode view |
| Z-sort toggle | Explained concept | Toggle on/off to see the visual artifact it solves |
| Live variables | Mentioned | Real-time display of angles, cos/sin, vertex/face counts |
| Face inspector | None | Hover over any triangle to see its vertex data and UV coords |
| Auto-rotate | Manual | One-click rotation to watch the formula in action |
| Keyboard shortcuts | None | `1-5` for stages, `R` for rotate, arrows for manual control |
| Keyboard-driven | Mouse only | Fully operable via keyboard |

## 🎓 Educational Features

### 5 Progressive Render Stages

| Stage | Name | What You Learn |
|-------|------|----------------|
| 1 | **Vertices** | 3D points are just (x, y, z) triplets — hover to inspect each one |
| 2 | **Wireframe** | Connect vertices with lines; see the projection formula in the code |
| 3 | **Solid Fill** | Fill triangles with color; notice overlapping issues without z-sort |
| 4 | **Z-Sort** | Toggle Painter's Algorithm on/off to see why depth sorting matters |
| 5 | **Texture** | Map a 2D image onto 3D triangles via affine UV transforms |

### Interactive Controls

- **Model Switcher** — Toggle between a simple cube (8 vertices) and the complex penguin model (200+ vertices)
- **Render Toggles** — Independently enable/disable wireframe, solid fill, textures, z-sorting, vertices
- **Rotation Sliders** — Manually rotate on X, Y axes with real-time feedback
- **Explode View** — Separate triangles from their centroid to visualize the mesh structure
- **Auto-Rotate** — Watch the formula in action with smooth animation
- **Live Variables** — See real-time values of angles, cos/sin, vertex/face counts update as you rotate
- **Face Inspector** — Hover over any face to see its vertex coordinates and UV mapping

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `1`-`5` | Switch render stage |
| `R` | Toggle auto-rotate |
| `Arrow keys` | Manual rotation |
| Mouse hover | Inspect faces |

## Quick Start

```console
$ git clone https://github.com/liyu1981/tsoding-3d-formula
$ cd tsoding-3d-formula
$ open index.html
```

Or visit the live demo: **[tsoding-formula.vercel.app](https://tsoding-formula.vercel.app)**

## Tech Stack

- **Pure HTML/CSS/JavaScript** — Zero dependencies, zero build tools
- **Canvas 2D API** — Software rendering, no WebGL
- **Windows 95 UI** — Classic retro aesthetic for the control panels

## Model Credits

- Penguin model: [penger-obj](https://github.com/Max-Kawula/penger-obj)
- Original video: [Tsoding — One Formula That Demystifies 3D Graphics](https://www.youtube.com/watch?v=qjWkNZ0SXfo)
