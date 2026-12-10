let center = {
  x: 400,
  y: 300,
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

function setup() {
  const canvas = createCanvas(800, 600);
  canvas.parent("canvas");
  angleMode(DEGREES);
}

function draw() {
  background(220);

  if (mouseIsPressed) {
    center = {
      x: mouseX,
      y: mouseY,
    };
    time = 0;
    r = 255 * Math.random();
    g = 255 * Math.random();
    b = 255 * Math.random();
  }
  time += 1 / 60;
  translate(center.x, center.y);
  fill(r, g, b);
  circle(0, 0, centerDiameter);
  for (let i = 0; i < 8; i++) {
    for (let j = 1; j <= radialLength; j++) {
      const offset =
        diameterRange.slice(0, j).reduce((a, b) => a + b, 0) -
        diameterRange[j - 1] / 2 +
        centerDiameter / 2 +
        radialSpacing * j;
      if (time > j * delay) {
        fill(
          max(0, r - fadeFactor * j),
          max(0, g - fadeFactor * j),
          max(0, b - fadeFactor * j),
        );
        circle(-offset, 0, diameterRange[j - 1]);
      }
    }
    rotate(45);
  }
}
