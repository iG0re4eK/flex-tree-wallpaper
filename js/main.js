import { Tree } from "./Tree.js";

const CONFIG = {
  FPS: 60,
  WIDTH_STICKS: 40,
  HEIGHT_STICKS: 300,
  DEPTH: 8,
};

const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const FPS = CONFIG.FPS;
const frameInterval = 1000 / FPS;

let lastFrame = 0;
let canvasWidth;
let canvasHeight;
let animationId = null;
let isMouseMoving = true;
let mouseTimeout = null;

let tree;
let mousePosition = { x: 0, y: 0 };

function init() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  tree = new Tree(
    canvasWidth / 2,
    canvasHeight,
    CONFIG.WIDTH_STICKS,
    CONFIG.HEIGHT_STICKS,
    CONFIG.DEPTH,
    context,
  );

  lastFrame = performance.now();
  animate();
}

function animate(timeStamp) {
  animationId = requestAnimationFrame(animate);

  const deltaTime = timeStamp - lastFrame;

  if (deltaTime >= frameInterval) {
    if (tree && isMouseMoving) {
      tree.update(mousePosition);
    }
    tree.draw(mousePosition);
    lastFrame = timeStamp;
  }
}

window.addEventListener("load", init);
window.addEventListener("resize", init);
window.addEventListener("mousemove", (e) => {
  mousePosition = { x: e.clientX, y: e.clientY };

  isMouseMoving = true;

  clearTimeout(mouseTimeout);
  mouseTimeout = setTimeout(() => {
    isMouseMoving = false;
  }, 100);
});
