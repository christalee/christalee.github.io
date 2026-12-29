const sketch = (p) => {
  const canvasWidth = Math.floor(p.windowWidth * 0.75);
  const canvasHeight = Math.floor(p.windowHeight * 0.8);
  let center = {
    x: canvasWidth / 2,
    y: canvasHeight / 2,
  };
  const centerDiameter = 100;
  const radialLength = 5;
  const radialSpacing = 5;
  const diameterRange = Array.from(
    { length: radialLength },
    (_, k) => (k + 1) * 5,
  ).reverse();

  const delay = 1;
  let time = 0;

  const fadeFactor = 25;
  let r = 255 * Math.random();
  let g = 255 * Math.random();
  let b = 255 * Math.random();

  p.setup = () => {
    p.createCanvas(canvasWidth, canvasHeight);
    p.angleMode(p.DEGREES);
  }

  p.draw = () => {
    p.background(220);

    if (p.mouseIsPressed) {
      center = {
        x: p.mouseX,
        y: p.mouseY,
      };
      time = 0;
      r = 255 * Math.random();
      g = 255 * Math.random();
      b = 255 * Math.random();
    }
    time += 1 / 60;
    p.translate(center.x, center.y);
    p.fill(r, g, b);
    p.circle(0, 0, centerDiameter);
    for (let i = 0; i < 8; i++) {
      for (let j = 1; j <= radialLength; j++) {
        const offset =
          diameterRange.slice(0, j).reduce((a, b) => a + b, 0) -
          diameterRange[j - 1] / 2 +
          centerDiameter / 2 +
          radialSpacing * j;
        if (time > j * delay) {
          p.fill(
            p.max(0, r - fadeFactor * j),
            p.max(0, g - fadeFactor * j),
            p.max(0, b - fadeFactor * j),
          );
          p.circle(-offset, 0, diameterRange[j - 1]);
        }
      }
      p.rotate(45);
    }
  }
}

new p5(sketch, "canvas");