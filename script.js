// 1. Grab DOM elements
const gridEl = document.getElementById("grid");
const rowsInput = document.getElementById("rows-input");
const colsInput = document.getElementById("cols-input");
const createGridBtn = document.getElementById("create-grid-btn");
const solveBtn = document.getElementById("solve-btn");
const clearBtn = document.getElementById("clear-btn");
const statusEl = document.getElementById("status");
const toolButtons = document.querySelectorAll(".tool-btn");
const randomWallsBtn = document.getElementById("random-walls-btn");
const visitedCountEl = document.getElementById("visited-count");
const pathCountEl = document.getElementById("path-count");

// 2. State variables
let grid = [];
let activeTool = "#";

// 3. Grid creation & rendering
function buildGrid(rows, cols) {
  // TODO: create a 2D array filled with "." and place S and E
  grid = []
  for(let i = 0; i < rows; i++){
    let row = []
    for(let j = 0; j <cols; j++){
      if( i == 0 && j == 0){
        row.push('S')
      }
      else if ( i == rows-1 && j == cols -1){
        row.push('E')
      }
      else{
        row.push('.')
      }
    }
    grid.push(row)
  }
}

function renderGrid() {
  // TODO: set gridTemplateColumns and create clickable cell divs inside gridEl
  const rows = grid.length;
  const cols = grid[0].length;

  gridEl.innerHTML = "";
  gridEl.style.gridTemplateColumns = `repeat(${cols}, 38px)`;

  for(let i = 0; i < rows; i++){
    for (let j = 0; j < cols; j++){
      const cell = document.createElement("div");
      cell.classList.add("cell");

        if(grid[i][j] === 'S'){
          cell.classList.add("start");
          cell.textContent = "S"
        }
        else if (grid[i][j] === 'E'){
          cell.classList.add("end")
          cell.textContent = 'E'
        }
        else if (grid[i][j] === '#') {
          cell.classList.add("wall")
        }
         else if (grid[i][j] === "*") {
  cell.classList.add("shortest-path");
  cell.textContent = "*";
}
        
        cell.addEventListener("click",()=> handleCellClick(i, j));
        gridEl.appendChild(cell);
    }
  }
}

function handleCellClick(i, j) {
  if (activeTool === "S" || activeTool === "E") {
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === activeTool) {
          grid[r][c] = ".";
        }
      }
    }
    grid[i][j] = activeTool;
  } else if (activeTool === "#") {
    if (grid[i][j] === "S" || grid[i][j] === "E") return;
    grid[i][j] = grid[i][j] === "#" ? "." : "#";
  } else if (activeTool === ".") {
    if (grid[i][j] === "S" || grid[i][j] === "E") return;
    grid[i][j] = ".";
  }

  renderGrid();
}

function hasStartAndEnd(){
  let hasStart = false;
  let hasEnd = false;

  for (let i = 0; i < grid.length; i++){
    for (let j = 0; j < grid[i].length; j++){
      if(grid[i][j] === 'S'){
        hasStart = true;
      }
      else if (grid[i][j] === 'E'){
        hasEnd = true;
      }
    }
  }
  return hasStart && hasEnd;
}

// 4. Core logic (port from your CLI version)
function isMazeValid(board) {
  
}

function findStartandEnd(maze) {
  let start = null;
  let end = null;

  for (let i = 0; i < maze.length; i++){
    for (let j = 0; j < maze[i].length; j++){
      if(maze[i][j] === "S"){
        start = [i, j]
      }
      else if(maze[i][j] === "E"){
        end = [i, j]
      }
    }
  }
  return {start, end};
}

function solveBFS(maze, start, end) {
  if (!start || !end) {
    return { found: false, visitedCount: 0, pathLength: null };
  }

  const rows = maze.length;
  const cols = maze[0].length;
  const [startR, startC] = start;
  const [endR, endC] = end;

  const queue = [[startR, startC, []]];
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  visited[startR][startC] = true;
  let visitedCount = 1;

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  while (queue.length > 0) {
    const [r, c, path] = queue.shift();

    if (r === endR && c === endC) {
      for (const [pr, pc] of path) {
        if (maze[pr][pc] === ".") {
          maze[pr][pc] = "*";
        }
      }
      return {
        found: true,
        visitedCount,
        pathLength: path.length,
      };
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !visited[nr][nc] &&
        maze[nr][nc] !== "#"
      ) {
        visited[nr][nc] = true;
        visitedCount++;
        queue.push([nr, nc, [...path, [nr, nc]]]);
      }
    }
  }

  return { found: false, visitedCount, pathLength: null };
}


//random wall
function clearPathMarks(maze) {
  for (let i = 0; i < maze.length; i++) {
    for (let j = 0; j < maze[i].length; j++) {
      if (maze[i][j] === "*") {
        maze[i][j] = ".";
      }
    }
  }
}

function resetStats() {
  visitedCountEl.textContent = "0";
  pathCountEl.textContent = "—";
}

function randomizeWalls(density = 0.25) {
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === "S" || grid[i][j] === "E") continue;
      grid[i][j] = Math.random() < density ? "#" : ".";
    }
  }
  renderGrid();
}

// 5
createGridBtn.addEventListener("click", () => {
  const rows = Number(rowsInput.value);
  const cols = Number(colsInput.value);

  buildGrid(rows, cols);
  renderGrid();
});

toolButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeTool = btn.dataset.tool;

    toolButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

solveBtn.addEventListener("click", () => {
  if (!hasStartAndEnd()) {
    statusEl.textContent = "Place both Start (S) and End (E) first.";
    return;
  }

  const { start, end } = findStartandEnd(grid);
  const solved = solveBFS(grid, start, end);

  renderGrid();
  statusEl.textContent = solved
    ? "Shortest path found (*)."
    : "No path found from S to E.";
});

clearBtn.addEventListener("click", () => {
  const rows = grid.length || Number(rowsInput.value) || 5;
  const cols = grid[0]?.length || Number(colsInput.value) || 5;

  buildGrid(rows, cols);
  renderGrid();
  statusEl.textContent = "Grid cleared.";
});

randomWallsBtn.addEventListener("click", () => {
  if (grid.length === 0) {
    buildGrid(Number(rowsInput.value), Number(colsInput.value));
  }
  randomizeWalls(0.25);
  statusEl.className = "status";
  statusEl.textContent = "Random walls generated.";
});

solveBtn.addEventListener("click", () => {
  if (!hasStartAndEnd()) {
    resetStats();
    statusEl.className = "status error";
    statusEl.textContent = "Place both Start (S) and End (E) first.";
    return;
  }

  clearPathMarks(grid);
  const { start, end } = findStartandEnd(grid);
  const { found, visitedCount, pathLength } = solveBFS(grid, start, end);

  renderGrid();
  visitedCountEl.textContent = String(visitedCount);
  pathCountEl.textContent = found ? String(pathLength) : "—";
  statusEl.className = found ? "status success" : "status error";
  statusEl.textContent = found
    ? "Shortest path found (*)."
    : "No path found from S to E.";
});

buildGrid(Number(rowsInput.value), Number(colsInput.value));
renderGrid();