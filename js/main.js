import { Tree } from "./Tree.js";

const CONFIG = {
  FPS: 60,
  WIDTH_STICKS: 40,
  HEIGHT_STICKS: 300,
  DEPTH: 6,
};

const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const FPS = CONFIG.FPS;
const frameInterval = 1000 / FPS;

let lastFrame = 0;
let canvasWidth;
let canvasHeight;
let animationId = null;
let isMouseMoving = false;
let isMouseDown = false;
// let mouseTimeout = null;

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

  if (context && context.clearRect) {
    context.clearRect(0, 0, canvasWidth, canvasHeight);
  }

  if (tree) {
    tree = null;
  }

  tree = new Tree(
    canvasWidth / 2,
    canvasHeight,
    CONFIG.WIDTH_STICKS,
    CONFIG.HEIGHT_STICKS,
    CONFIG.DEPTH,
    context,
  );

  tree.draw(mousePosition);

  lastFrame = performance.now();
  animate();
}

function animate(timeStamp) {
  animationId = requestAnimationFrame(animate);

  const deltaTime = timeStamp - lastFrame;

  if (deltaTime > 0) {
    if (isMouseMoving && isMouseDown) {
      tree.update(mousePosition);
    }
  }

  if (deltaTime >= frameInterval) {
    if (isMouseMoving && isMouseDown) {
      tree.draw(mousePosition);
      lastFrame = timeStamp;
    }
  }
}

window.addEventListener("load", init);
window.addEventListener("resize", init);
window.addEventListener("mousemove", (e) => {
  mousePosition = { x: e.clientX, y: e.clientY };

  isMouseMoving = true;

  /* clearTimeout(mouseTimeout);
  mouseTimeout = setTimeout(() => {
    isMouseMoving = false;
  }, 100); */
});

window.addEventListener("mousedown", (e) => {
  if (e.button === 0) {
    isMouseDown = true;
  }
});

window.addEventListener("mouseup", (e) => {
  if (e.button === 0) {
    isMouseDown = false;
    isMouseMoving = false;
  }
});

window.addEventListener("mouseleave", () => {
  isMouseMoving = false;
});

setInterval(() => {
  if (document.hidden || !tree) return;

  const imageData = context.getImageData(0, 0, 1, 1);
  const pixel = imageData.data;

  if (pixel[0] < 10 && pixel[1] < 10 && pixel[2] < 10) {
    tree.draw(mousePosition);
  }
}, 1000);
