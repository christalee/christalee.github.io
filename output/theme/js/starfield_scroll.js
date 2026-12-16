let stars = [];
const delay = 1;
let time = 1;
let canvasWidth = 800;
let canvasHeight = 600;
let fontSize = 14;
let paused = false;

let canvas;
let pauseButton;
let canvasHeightField;
let canvasWidthField;
let fontSizeSlider;
let fontSizeLabel;

function setup() {
  canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent("canvas");

  const canvasWidthLabel = createSpan("Width: ");
  canvasWidthLabel.parent("canvasWidthField");
  canvasWidthLabel.class("label");
  canvasWidthField = createInput(String(canvasWidth));
  canvasWidthField.parent("canvasWidthField");
  canvasWidthField.class("textInput");

  const canvasHeightLabel = createSpan("Height: ");
  canvasHeightLabel.parent("canvasHeightField");
  canvasHeightLabel.class("label");
  canvasHeightField = createInput(String(canvasHeight));
  canvasHeightField.parent("canvasHeightField");
  canvasHeightField.class("textInput");

  fontSizeSlider = createSlider(8, 24, fontSize, 2);
  fontSizeSlider.parent("fontSizeSlider");
  fontSizeLabel = createP(`font size: ${fontSizeSlider.value()}`);
  fontSizeLabel.parent("fontSizeSlider");
  fontSizeSlider.input(() =>
    fontSizeLabel.html(`font size: ${fontSizeSlider.value()}`),
  );

  const applyButton = createButton("apply");
  applyButton.parent("buttons");
  applyButton.mousePressed(apply);

  pauseButton = createButton("pause");
  pauseButton.parent("buttons");
  pauseButton.mousePressed(pause);

  const clearButton = createButton("clear");
  clearButton.parent("buttons");
  clearButton.mousePressed(() => (stars = []));

  const saveButton = createButton("save");
  saveButton.parent("buttons");
  saveButton.mousePressed(() => save(canvas, "starfield_scroll.png"));
}

function apply() {
  canvasWidth = Number(canvasWidthField.value());
  canvasHeight = Number(canvasHeightField.value());
  fontSize = fontSizeSlider.value();
  resizeCanvas(canvasWidth, canvasHeight);
}

function pause() {
  paused = !paused;
  if (paused) {
    pauseButton.html("unpause");
  } else {
    pauseButton.html("pause");
  }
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
    time = 0;
  }
  for (let i = 0; i < stars.length; i++) {
    text(stars[i], 0, i * fontSize + 1);
  }
}
