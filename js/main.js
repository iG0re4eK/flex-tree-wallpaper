import { Tree } from "./Tree.js";

const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const FPS = 120;
const frameInterval = 1000 / FPS;

let lastFrame = 0;
let canvasWidth;
let canvasHeight;
let animationId = null;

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

  tree = new Tree(canvasWidth / 2, canvasHeight, context);

  lastFrame = performance.now();
  animate();
}

function animate(timeStamp) {
  animationId = requestAnimationFrame(animate);

  const deltaTime = timeStamp - lastFrame;

  if (deltaTime >= frameInterval) {
    if (tree) {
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
});
