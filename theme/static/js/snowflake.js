let axisCount = 6;
let showAxes = true;
let mirror = false;
let drawing = [];
let lineColor = 0;
let strokeWidth = 10;
let canvasWidth = 800;
let canvasHeight = 600;

let canvas;
let canvasHeightField;
let canvasWidthField;
let axisCountSelect;
let showAxesCheckbox;
let lineColorPicker;
let strokeWidthField;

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

  const axisCountLabel = createSpan("Axis Count: ");
  axisCountLabel.parent("axisCountSelect");
  axisCountSelect = createSelect();
  [2, 3, 4, 5, 6, 8, 10, 12].forEach((n) => axisCountSelect.option(n));
  axisCountSelect.selected(axisCount);
  axisCountSelect.parent("axisCountSelect");

  showAxesCheckbox = createCheckbox(" show axes", showAxes);
  showAxesCheckbox.parent("showAxesCheckbox");

  mirrorCheckbox = createCheckbox(" mirror", mirror);
  mirrorCheckbox.parent("showAxesCheckbox");

  const lineColorLabel = createSpan("Color: ");
  lineColorLabel.parent("lineColorPicker");
  lineColorLabel.class("label");
  lineColorPicker = createColorPicker("#000000");
  lineColorPicker.parent("lineColorPicker");

  const strokeWidthLabel = createSpan("Thickness: ");
  strokeWidthLabel.parent("strokeWidthField");
  strokeWidthLabel.class("label");
  strokeWidthField = createInput(String(strokeWidth));
  strokeWidthField.parent("strokeWidthField");
  strokeWidthField.class("textInput");

  const applyButton = createButton("apply");
  applyButton.parent("buttons");
  applyButton.mousePressed(apply);

  const clearButton = createButton("clear");
  clearButton.parent("buttons");
  clearButton.mousePressed(() => (drawing = []));
  angleMode(DEGREES);

  const saveButton = createButton("save");
  saveButton.parent("buttons");
  saveButton.mousePressed(() => save(canvas, "rotational_symmetry.png"));
}

function apply() {
  canvasWidth = Number(canvasWidthField.value());
  canvasHeight = Number(canvasHeightField.value());
  resizeCanvas(canvasWidth, canvasHeight);
  axisCount = Number(axisCountSelect.selected());
  showAxes = showAxesCheckbox.checked();
  mirror = mirrorCheckbox.checked();
  lineColor = lineColorPicker.value();
  strokeWidth = Number(strokeWidthField.value());
}

function mouseDragged() {
  // Only register drawing on the canvas
  if (
    mouseX > 0 &&
    mouseX < canvasWidth &&
    mouseY > 0 &&
    mouseY < canvasHeight
  ) {
    const newCircle = {
      color: lineColor,
      x: mouseX - canvasWidth / 2,
      y: mouseY - canvasHeight / 2,
      d: strokeWidth,
    };
    drawing.push(newCircle);
  }
}

function draw() {
  background(220);
  translate(canvasWidth / 2, canvasHeight / 2);

  for (let i = 0; i < axisCount; i++) {
    if (showAxes) {
      stroke(0);
      line(0, 0, 0, -(canvasHeight / 2));
    }
    for (const c of drawing) {
      fill(c.color);
      stroke(c.color);
      circle(c.x, c.y, c.d);

      if (mirror) {
        // mirrors across the x-axis
        applyMatrix(-1, 0, 0, 1, 0, 0);
        circle(c.x, c.y, c.d);
        // remove the mirror by mirroring again
        applyMatrix(-1, 0, 0, 1, 0, 0);
      }
    }
    rotate(360 / axisCount);
  }
}
