import { Stick } from "./Stick.js";

export class Tree {
  constructor(x, y, context) {
    this.x = x;
    this.y = y;
    this.context = context;

    this.rootStick = new Stick(x, y, 40, 300, 0, "brown", 150, context, 0);
  }

  update(mousePosition) {
    if (mousePosition && this.rootStick) {
      this.rootStick.update(mousePosition);
    }
  }

  draw(mousePosition) {
    this.context.clearRect(
      0,
      0,
      this.context.canvas.width,
      this.context.canvas.height,
    );

    if (this.rootStick) {
      this.rootStick.draw(mousePosition);
    }
  }
}
