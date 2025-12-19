// ===== Canvas 設定 =====
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

const WIDTH = 31;
const HEIGHT = 21;

const PATH = 0;
const WALL = 1;
const GOAL = 2;
const START = 3;

const PATH_COLOR = "white";
const WALL_COLOR = "gray";
const GOAL_COLOR = "blue";
const START_COLOR = "green";
const PLAYER_COLOR = "red";

let maze = [];
let start = null;
let goal = null;
let player = null;

// ===== 迷路生成 =====
function initMaze() {
    // 壁で埋める
    maze = Array.from({ length: HEIGHT }, () =>
        Array.from({ length: WIDTH }, () => WALL)
    );

    // ランダムな奇数座標から掘り始め
    let i = 2 * Math.floor(Math.random() * (WIDTH / 2)) + 1;
    let j = 2 * Math.floor(Math.random() * (HEIGHT / 2)) + 1;
    maze[j][i] = PATH;

    dig(i, j);
    setStart();
    setGoal();
}

function dig(i, j) {
    const directions = [
        [0, -2], // UP
        [0, 2],  // DOWN
        [-2, 0], // LEFT
        [2, 0]   // RIGHT
    ];

    shuffle(directions);

    for (const [dx, dy] of directions) {
        let ni = i + dx;
        let nj = j + dy;

        if (ni > 0 && ni < WIDTH && nj > 0 && nj < HEIGHT && maze[nj][ni] === WALL) {
            maze[nj][ni] = PATH;
            maze[j + dy / 2][i + dx / 2] = PATH; // 間の壁も通す
            dig(ni, nj);
        }
    }
}

function setStart() {
    for (let j = 0; j < HEIGHT; j++) {
        for (let i = 0; i < WIDTH; i++) {
            if (maze[j][i] === PATH) {
                maze[j][i] = START;
                start = { x: i, y: j };
                player = { x: i, y: j };
                return;
            }
        }
    }
}

function setGoal() {
    for (let j = HEIGHT - 1; j >= 0; j--) {
        for (let i = WIDTH - 1; i >= 0; i--) {
            if (maze[j][i] === PATH) {
                maze[j][i] = GOAL;
                goal = { x: i, y: j };
                return;
            }
        }
    }
}

// ===== 描画 =====
function drawMaze() {
    const cellW = CANVAS_WIDTH / WIDTH;
    const cellH = CANVAS_HEIGHT / HEIGHT;

    for (let j = 0; j < HEIGHT; j++) {
        for (let i = 0; i < WIDTH; i++) {
            let color = PATH_COLOR;

            if (maze[j][i] === WALL) color = WALL_COLOR;
            if (maze[j][i] === GOAL) color = GOAL_COLOR;
            if (maze[j][i] === START) color = START_COLOR;

            ctx.fillStyle = color;
            ctx.fillRect(i * cellW, j * cellH, cellW, cellH);
        }
    }

    // プレイヤー
    ctx.fillStyle = PLAYER_COLOR;
    ctx.fillRect(player.x * cellW, player.y * cellH, cellW, cellH);
}

// ===== プレイヤー移動 =====
function movePlayer(dx, dy) {
    let nx = player.x + dx;
    let ny = player.y + dy;

    if (nx < 0 || nx >= WIDTH || ny < 0 || ny >= HEIGHT) return;
    if (maze[ny][nx] === WALL) return;

    player.x = nx;
    player.y = ny;

    if (maze[ny][nx] === GOAL) {
        alert("クリア！");
    }

    drawMaze();
}

// ===== キー操作 =====
document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") movePlayer(0, -1);
    if (e.key === "ArrowDown") movePlayer(0, 1);
    if (e.key === "ArrowLeft") movePlayer(-1, 0);
    if (e.key === "ArrowRight") movePlayer(1, 0);
});

// ===== 配列シャッフル =====
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

// ===== ゲーム開始 =====
initMaze();
drawMaze();
