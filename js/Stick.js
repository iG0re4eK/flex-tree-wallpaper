export class Stick {
  constructor(x, y, width, height, angle, color, radius, context, depth = 0) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.angle = angle;
    this.color = color;
    this.radius = radius;
    this.context = context;
    this.depth = depth;
    this.children = [];
    this.debugColor = "green";
    this.originalAngle = angle;

    this.endX = this.x + Math.sin(this.angle) * this.height;
    this.endY = this.y - Math.cos(this.angle) * this.height;

    if (this.depth < 8) {
      this.generateChildren();
    }
  }

  generateChildren() {
    const childCount = 2 + Math.floor(Math.random() * 2);
    const childDepth = this.depth + 1;

    const scaleSize = 0.7;
    const childWidth = this.width * scaleSize;
    const childHeight = this.height * scaleSize;
    const childRadius = this.radius * scaleSize;

    const colorRatio = childDepth / 6;
    const r = 139 - (139 - 34) * colorRatio;
    const g = 69 + (139 - 69) * colorRatio;
    const b = 19 + (34 - 19) * colorRatio;
    const childColor = `rgb(${r}, ${g}, ${b})`;

    const angleSpread = 1.2;
    const baseAngleOffset = -0.6;

    for (let i = 0; i < childCount; i++) {
      const angleOffset =
        baseAngleOffset + (i / (childCount - 1)) * angleSpread;
      const randomOffset = (Math.random() - 0.5) * 0.4;
      const childAngle = this.angle + angleOffset + randomOffset;

      const child = new Stick(
        this.endX,
        this.endY,
        childWidth,
        childHeight,
        childAngle,
        childColor,
        childRadius,
        this.context,
        childDepth,
      );

      this.children.push(child);
    }
  }

  checkMouse(position) {
    if (!position) {
      this.debugColor = "green";
      return false;
    }

    const dx = position.x - this.x;
    const dy = position.y - this.y;

    const cos = Math.cos(-this.angle);
    const sin = Math.sin(-this.angle);
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;

    const distance = Math.hypot(localX, localY + this.radius);

    const isHover = distance < this.radius;
    this.debugColor = isHover ? "red" : "green";

    if (isHover) {
      this.setChildrenDebugColor("red");
    } else {
      this.setChildrenDebugColor("green");
    }

    return isHover;
  }

  setChildrenDebugColor(color) {
    this.debugColor = color;
    for (const child of this.children) {
      child.setChildrenDebugColor(color);
    }
  }

  draw(mousePosition) {
    this.context.save();
    this.context.translate(this.x, this.y);
    this.context.rotate(this.angle);

    this.context.beginPath();
    this.context.moveTo(0, 0);
    this.context.lineTo(0, -this.height);
    this.context.strokeStyle = this.color;
    this.context.lineWidth = this.width;
    this.context.lineCap = "round";
    this.context.stroke();

    this.checkMouse(mousePosition);

    /* const positionY = -this.radius;
    this.context.beginPath();
    this.context.arc(0, positionY, this.radius, 0, Math.PI * 2);
    this.context.strokeStyle = this.debugColor;
    this.context.lineWidth = 1;
    this.context.stroke();

    this.context.beginPath();
    this.context.arc(0, positionY, 4, 0, Math.PI * 2);
    this.context.fillStyle = this.debugColor;
    this.context.fill();

    this.context.beginPath();
    this.context.arc(0, 0, 4, 0, Math.PI * 2);
    this.context.fillStyle = "blue";
    this.context.fill(); */

    this.context.restore();

    for (const child of this.children) {
      child.draw(mousePosition);
    }
  }
}
