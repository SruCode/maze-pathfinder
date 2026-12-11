# Maze Pathfinder

An interactive **Breadth-First Search (BFS)** shortest-path visualizer built with HTML, CSS, and vanilla JavaScript on a 2D grid.

## Live Demo
- **Repository:** https://github.com/SruCode/maze-pathfinder
- **Live Site:** https://srucode.github.io/maze-pathfinder/

## Features
- **Custom Grid Size:** Generate grids by setting rows and columns and clicking **Apply Size**.
- **Interactive Paint Tools:** Place or toggle **Wall (`#`)**, **Open (`.`)**, **Start (`S`)**, and **End (`E`)**.
- **Random Walls:** Scatter random obstacles across open cells while keeping `S` and `E` intact.
- **Shortest Path Solver (BFS):** Finds a shortest route on unweighted grids using 4-directional movement (`up`, `down`, `left`, `right`) and marks path cells with `*`.
- **Live Stats & Reset:** Displays **Visited** cells and **Path Length**, and resets the board cleanly.

## Tech Stack
- **HTML5** (`index.html`)
- **CSS3** (`style.css`)
- **JavaScript** (`script.js`)

## Complexity
- **Time Complexity:** $O(R \times C)$, where $R$ is the number of rows and $C$ is the number of columns.
- **Space Complexity:** $O(R \times C)$ for the `visited` grid and BFS queue.

## Planned Improvements
- Click-and-drag cell painting
- Step-by-step search and path animation
- Additional pathfinding algorithms (such as DFS or A*)
