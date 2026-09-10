# "One Formula That Demystifies 3D Graphics" — Educational Demo

An interactive, step-by-step educational demo that teaches how 3D graphics work using pure JavaScript — no WebGL, no libraries, just the math.

Based on the original source code from Tsoding's YouTube Video:

[![thumbnail](./imgs/thumbnail.png)](https://www.youtube.com/watch?v=qjWkNZ0SXfo)

## 🎓 Educational Features

### 5 Progressive Render Stages
Walk through the 3D rendering pipeline step by step:

| Stage | Name | What You Learn |
|-------|------|----------------|
| 1 | **Vertices** | 3D points are just (x, y, z) triplets |
| 2 | **Wireframe** | Vertices are connected by edges; the projection formula: `screen = vertex.xyz / vertex.z` |
| 3 | **Solid Fill** | Triangles are rasterized with color |
| 4 | **Z-Sort** | Painter's Algorithm — sort triangles back-to-front to handle overlap |
| 5 | **Texture** | Affine texture mapping via UV coordinates and matrix transforms |

### Interactive Controls
- **Model Switcher** — Toggle between a simple cube (8 vertices) and the complex penguin model
- **Render Toggles** — Independently enable/disable wireframe, solid fill, textures, z-sorting, vertices
- **Rotation Sliders** — Manually rotate on X, Y axes
- **Explode View** — Separate triangles from their centroid to see the mesh structure
- **Auto-Rotate** — Watch the formula in action (press `R` to toggle)
- **Live Variables** — See real-time values of angles, cos/sin, vertex/face counts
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
$ git clone https://github.com/tsoding/formula
$ cd formula
$ open index.html
```

Or deploy to GitHub Pages and visit the live version.

## The One Formula

The core insight of 3D graphics is deceptively simple:

```
screen_x = x / z
screen_y = y / z
```

Divide a 3D point's x and y coordinates by its z (depth), and you get a 2D projection that naturally creates the illusion of depth — things farther away appear smaller.

## Tech Stack

- **Pure HTML/CSS/JavaScript** — Zero dependencies, zero build tools
- **Canvas 2D API** — Software rendering, no WebGL
- **Procedural texture** — UV test grid generated at runtime (no external images needed)

## Model Credits

Penguin model: [penger-obj](https://github.com/Max-Kawula/penger-obj)

[![penger-obj](./imgs/penger-obj.png)](https://github.com/Max-Kawula/penger-obj)
