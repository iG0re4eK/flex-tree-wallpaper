import { Stick } from "./Stick.js";

export class Tree {
  constructor(x, y, context) {
    this.x = x;
    this.y = y;
    this.context = context;

    this.rootStick = new Stick(x, y, 40, 300, 0, "brown", 150, context, 0);
  }

  update(mousePosition) {
    if (mousePosition) {
      this.updateStickAngles(this.rootStick, mousePosition);
    }
  }

  updateStickAngles(stick, mousePosition) {
    const dx = mousePosition.x - stick.x;
    const dy = mousePosition.y - stick.y;
    const distance = Math.hypot(dx, dy);

    const maxInfluenceDistance = stick.radius * 1.5;

    if (distance < maxInfluenceDistance && distance > 1) {
      const angleToMouse = Math.atan2(dx, -dy);
      const influence = 1 - distance / maxInfluenceDistance;

      let angleDiff = angleToMouse - stick.originalAngle;
      angleDiff = Math.atan2(Math.sin(angleDiff), Math.cos(angleDiff));

      const maxAngleChange = Math.PI / 3;
      const clampedAngleDiff = Math.max(
        -maxAngleChange,
        Math.min(maxAngleChange, angleDiff),
      );

      const targetAngle = stick.originalAngle + clampedAngleDiff * influence;

      let currentDiff = targetAngle - stick.angle;
      currentDiff = Math.atan2(Math.sin(currentDiff), Math.cos(currentDiff));
      stick.angle += currentDiff * 0.02;

      stick.endX = stick.x + Math.sin(stick.angle) * stick.height;
      stick.endY = stick.y - Math.cos(stick.angle) * stick.height;
    } else {
      let currentDiff = stick.originalAngle - stick.angle;
      currentDiff = Math.atan2(Math.sin(currentDiff), Math.cos(currentDiff));
      stick.angle += currentDiff * 0.05;

      stick.endX = stick.x + Math.sin(stick.angle) * stick.height;
      stick.endY = stick.y - Math.cos(stick.angle) * stick.height;
    }

    for (const child of stick.children) {
      child.x = stick.endX;
      child.y = stick.endY;
      this.updateStickAngles(child, mousePosition);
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
