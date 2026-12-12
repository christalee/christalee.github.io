let stars = [];
const delay = 1;
let time = 1;
const canvasWidth = 800;
const canvasHeight = 600;
const fontSize = 14;
let paused = false;

function setup() {
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent("canvas");
}

function mouseClicked() {
    paused = !paused;
}

function draw() {
  background(220);
  fill(0);
  textSize(fontSize);
  textFont("Courier New");

  time += paused ? 0 : 1 / 60;

  if (time > delay) {
    let line = "";
    let char;
    // textWidth is the easiest way to figure out how long the line is
    while (textWidth(line) < canvasWidth) {
      const flip = Math.random();
      if (flip > 0.5) {
        char = "*";
      } else {
        char = " ";
      }
      line += char;
    }

    if (stars.length > Math.floor(canvasHeight / fontSize)) {
      stars = stars.slice(1);
    }
    stars.push(line);
    time = 0
  }
  for (let i = 0; i < stars.length; i++) {
    text(stars[i], 0, i * fontSize + 1);
  }
}
