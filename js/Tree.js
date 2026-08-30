import { Stick } from "./Stick.js";

export class Tree {
  constructor(x, y, widthSticks, heightSticks, depth, context) {
    this.x = x;
    this.y = y;
    this.widthSticks = widthSticks;
    this.heightSticks = heightSticks;
    this.depth = depth;
    this.context = context;

    this.rootStick = new Stick(
      this.x,
      this.y,
      this.widthSticks,
      this.heightSticks,
      0,
      "rgb(139, 69, 19)",
      this.heightSticks,
      this.context,
      0,
      this.depth,
    );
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
