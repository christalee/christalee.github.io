let canvasWidth = 800;
let canvasHeight = 600;
let randomSeed = 0;
let numColors = 1;
let margin = 32;
let xClipBound = 100;
let noiseScale = 0.07;
let yStep = 32;
let yScale = 50;
let strokeWidth = 3;

let canvasWidthField;
let canvasHeightField;
let marginField;
let randomSeedField;
let numColorsSlider;
let numColorsLabel;
let strokeWidthSlider;
let strokeWidthLabel;
let noiseScaleField;
let yStepField;
let yScaleField;
let xClipBoundField;

const COLORS = ["blue", "red", "green", "yellow", "cyan", "magenta"]

function setup() {
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent("canvas")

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

  const marginLabel = createSpan("Margin: ");
  marginLabel.parent("marginField");
  marginLabel.class("label");
  marginField = createInput(String(margin), "number");
  marginField.parent("marginField");
  marginField.class("textInput");

  const randomSeedLabel = createSpan("Random Seed: ");
  randomSeedLabel.parent("randomSeedField");
  randomSeedLabel.class("label");
  randomSeedField = createInput(String(randomSeed), "number");
  randomSeedField.parent("randomSeedField");
  randomSeedField.class("textInput");

  numColorsSlider = createSlider(1, 6, numColors);
  numColorsSlider.parent("numColorsSlider");
  numColorsLabel = createP(`# of colors: ${numColorsSlider.value()}`);
  numColorsLabel.parent("numColorsSlider");
  numColorsSlider.input(() =>
    numColorsLabel.html(`# of colors: ${numColorsSlider.value()}`),
  );

  strokeWidthSlider = createSlider(1, 10, strokeWidth);
  strokeWidthSlider.parent("strokeWidthSlider");
  strokeWidthLabel = createP(`stroke width: ${strokeWidthSlider.value()}`);
  strokeWidthLabel.parent("strokeWidthSlider");
  strokeWidthSlider.input(() =>
    strokeWidthLabel.html(`stroke width: ${strokeWidthSlider.value()}`),
  );

  const noiseScaleLabel = createSpan("Noise Scale: ");
  noiseScaleLabel.parent("noiseScaleField");
  noiseScaleLabel.class("label");
  noiseScaleField = createInput(String(noiseScale), "number");
  noiseScaleField.parent("noiseScaleField");
  noiseScaleField.class("textInput");

  const xClipBoundLabel = createSpan("X-Clip Width: ");
  xClipBoundLabel.parent("xClipBoundField");
  xClipBoundLabel.class("label");
  xClipBoundField = createInput(String(xClipBound), "number");
  xClipBoundField.parent("xClipBoundField");
  xClipBoundField.class("textInput");

  const yStepLabel = createSpan("Y-Step: ");
  yStepLabel.parent("yStepField");
  yStepLabel.class("label");
  yStepField = createInput(String(yStep), "number");
  yStepField.parent("yStepField");
  yStepField.class("textInput");

  const yScaleLabel = createSpan("Y-Scale: ");
  yScaleLabel.parent("yScaleField");
  yScaleLabel.class("label");
  yScaleField = createInput(String(yScale), "number");
  yScaleField.parent("yScaleField");
  yScaleField.class("textInput");

  const applyButton = createButton("apply");
  applyButton.parent("buttons");
  applyButton.mousePressed(apply);

  const saveButton = createButton("save");
  saveButton.parent("buttons");
  saveButton.mousePressed(() => save(canvas, "noise_division.png"));

  noLoop();
}

function apply() {
  canvasWidth = Number(canvasWidthField.value());
  canvasHeight = Number(canvasHeightField.value());
  resizeCanvas(canvasWidth, canvasHeight);
  margin = Number(marginField.value());
  randomSeed = Number(randomSeedField.value());
  numColors = numColorsSlider.value();
  strokeWidth = strokeWidthSlider.value();
  noiseScale = Number(noiseScaleField.value());
  xClipBound = Number(xClipBoundField.value());
  yStep = Number(yStepField.value());
  yScale = Number(yScaleField.value());
}

function range(start, end, step = 1) {
  if (end === undefined) {
    end = start;
    start = 0;
  }
  const result = [];
  for (let i = start; step > 0 ? i < end : i > end; i += step) {
    result.push(i);
  }
  return result;
}

function draw() {
  background(220);
  strokeWeight(strokeWidth);
  noiseSeed(randomSeed);

  const xStart = margin;
  const xEnd = canvasWidth - margin;
  const xBoundL = margin + xClipBound;
  const xBoundR = canvasWidth - margin - xClipBound;

  const yStart = margin + yScale;
  const yEnd = canvasHeight - margin;

  const colors = COLORS.slice(0, numColors);

  const xRange = range(xStart, xEnd);
  const yRange = range(yStart, yEnd, yStep);

  for (let i of range(yRange.length)) {
    const y = yRange[i];
    const strokeColor = colors[Math.floor(Math.random() * colors.length)];
    stroke(strokeColor);
    // fill at 0.5 opacity for blending
    const fillColor = color(strokeColor);
    fillColor.setAlpha(128);
    fill(fillColor);
    beginShape();
    for (let j of range(xRange.length)) {
      const x = xRange[j]

      if (x < xBoundL || x > xBoundR) {
        vertex(x, y);
      } else {
        const xSine = map(x, xBoundR, xBoundL, 0, PI);
        const p = noise(x * noiseScale, y);
        vertex(x, y - p * sin(xSine) * yScale);
      }
    }
    endShape();
  }
}
