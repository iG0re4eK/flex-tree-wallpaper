export class Stick {
  constructor(
    x,
    y,
    width,
    height,
    angle,
    color,
    radius,
    context,
    depth,
    maxDepth,
  ) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.angle = angle;
    this.color = color;
    this.radius = radius;
    this.context = context;
    this.depth = depth;
    this.maxDepth = maxDepth;

    this.children = [];
    this.debugColor = "green";
    this.originalAngle = angle;

    this.speed = 0.07;

    this.endX = this.x + Math.sin(this.angle) * this.height;
    this.endY = this.y - Math.cos(this.angle) * this.height;

    if (this.depth < this.maxDepth) {
      console.log(depth, maxDepth);

      this.generateChildren();
    }
  }

  moveTowards(targetAngle, speed) {
    let diff = targetAngle - this.angle;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));

    const maxStep = speed;
    if (Math.abs(diff) > maxStep) {
      this.angle += Math.sign(diff) * maxStep;
    } else {
      this.angle += diff;
    }

    this.endX = this.x + Math.sin(this.angle) * this.height;
    this.endY = this.y - Math.cos(this.angle) * this.height;
  }

  update(mousePosition) {
    const dx = mousePosition.x - this.x;
    const dy = mousePosition.y - this.y;
    const distance = Math.hypot(dx, dy);

    const maxInfluenceDistance = this.radius;

    if (distance < maxInfluenceDistance && distance > 1) {
      const angleToMouse = Math.atan2(dx, -dy);
      const influence = 1 - distance / maxInfluenceDistance;

      let angleDiff = angleToMouse - this.originalAngle;
      angleDiff = Math.atan2(Math.sin(angleDiff), Math.cos(angleDiff));

      const maxAngleChange = Math.PI / 3;
      const clampedAngleDiff = Math.max(
        -maxAngleChange,
        Math.min(maxAngleChange, angleDiff),
      );

      const targetAngle = this.originalAngle + clampedAngleDiff * influence;

      this.moveTowards(targetAngle, this.speed);
    } else {
      this.moveTowards(this.originalAngle, this.speed);
    }

    for (const child of this.children) {
      child.x = this.endX;
      child.y = this.endY;
      child.update(mousePosition);
    }
  }

  generateChildren() {
    const childCount = 2 + Math.floor(Math.random() * 2);
    const childDepth = this.depth + 1;

    const scaleSize = 0.7;
    const childWidth = this.width * scaleSize;
    const childHeight = this.height * scaleSize;
    const childRadius = this.radius * scaleSize;

    const colorRatio = childDepth / 16;
    const r = 139 - (139 - 34) * colorRatio;
    const g = 69 + (139 - 69) * colorRatio;
    const b = 19 + (34 - 19) * colorRatio;
    const childColor = `rgb(${r}, ${g}, ${b})`;

    const angleSpread = 1.5;
    const baseAngleOffset = -0.7;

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
        this.maxDepth,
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

    if (this.children.length === 0) {
      this.context.beginPath();
      this.context.ellipse(
        0,
        -this.height,
        this.width * 0.8,
        this.width * 2.5,
        0,
        0,
        Math.PI * 2,
      );
      this.context.fillStyle = "rgba(50, 200, 50, 0.8)";
      this.context.fill();
      this.context.strokeStyle = "darkgreen";
      this.context.lineWidth = 2;
      this.context.stroke();

      this.context.beginPath();
      this.context.moveTo(0, -this.height - this.width * 2);
      this.context.lineTo(0, -this.height + this.width * 2);
      this.context.strokeStyle = "rgba(0, 100, 0, 0.5)";
      this.context.lineWidth = 1;
      this.context.stroke();
    }

    this.context.restore();

    for (const child of this.children) {
      child.draw(mousePosition);
    }
  }
}
