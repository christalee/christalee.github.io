const canvasWidth = 800;
const canvasHeight = 600;
const arrowLength = 500;
const arrowSpacing = 25;
const positiveCharges = [];
const negativeCharges = [];
let showCharges = true;
let chargeSign = -1;

let fieldVecs = new Map();

let chargeSignToggle;
let showChargesCheckbox;

function setup() {
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent("canvas");

  // set up map of arrows to vectors
  for (
    let x = -canvasWidth / 2;
    x < canvasWidth / 2 + arrowSpacing;
    x += arrowSpacing
  ) {
    for (
      let y = -canvasHeight / 2;
      y < canvasHeight / 2 + arrowSpacing;
      y += arrowSpacing
    ) {
      fieldVecs.set(`[${x}, ${y}]`, createVector(0, 0));
    }
  }

  // Toggle for pos/neg charge
  const negativeLabel = createSpan("- ");
  negativeLabel.parent("chargeSignToggle");
  negativeLabel.class("label");
  chargeSignToggle = createSlider(-1, 1, chargeSign, 2);
  chargeSignToggle.parent("chargeSignToggle");
  const positiveLabel = createSpan(" +");
  positiveLabel.parent("chargeSignToggle");
  positiveLabel.class("label");
  chargeSignToggle.input(() => chargeSign = chargeSignToggle.value());

  // Toggle for show/hide charges
  showChargesCheckbox = createCheckbox(" show charges", showCharges);
  showChargesCheckbox.parent("showChargesToggle");
  showChargesCheckbox.mouseClicked(() => showCharges = showChargesCheckbox.checked());

  // Save button
  const saveButton = createButton("save");
  saveButton.parent("buttons");
  saveButton.mousePressed(() => save(canvas, "fieldlines.png"));
}

function arrow(center, mag, angle) {
  const [centerX, centerY] = center;
  push();
  translate(centerX, centerY);
  rotate(angle - HALF_PI);
  line(0, -mag / 2, 0, mag / 2);
  line(0, mag / 2, -2, (mag / 2) - 2);
  line(0, mag / 2, +2, (mag / 2) - 2);
  pop();
}

function mouseClicked() {
  if (
    mouseX > 0 &&
    mouseX < canvasWidth &&
    mouseY > 0 &&
    mouseY < canvasHeight
  ) {
    const newCharge = {
      x: mouseX - (canvasWidth / 2),
      // need to reflect across the x-axis, from +y to -y
      y: -(mouseY - (canvasHeight / 2)),
    }
    for (
      let x = -canvasWidth / 2;
      x < canvasWidth / 2 + arrowSpacing;
      x += arrowSpacing
    ) {
      for (
        let y = -canvasHeight / 2;
        y < canvasHeight / 2 + arrowSpacing;
        y += arrowSpacing
      ) {
        let distVec;
        if (chargeSign == 1) {
          distVec = createVector(newCharge.x - x, newCharge.y - y);
          positiveCharges.push(newCharge);
        } else {
          distVec = createVector(x - newCharge.x, y - newCharge.y);
          negativeCharges.push(newCharge);
        }
        const fieldVec = distVec.setMag(1 / distVec.mag());
        fieldVecs.get(`[${x}, ${y}]`).add(fieldVec);
      }
    }
  }
}

function draw() {
  background(220);
  // translate and mirror across x-axis to use sane coordinates
  translate(canvasWidth / 2, canvasHeight / 2);
  applyMatrix(1, 0, 0, -1, 0, 0);

  for (
    let x = -canvasWidth / 2;
    x < canvasWidth / 2 + arrowSpacing;
    x += arrowSpacing
  ) {
    for (
      let y = -canvasHeight / 2;
      y < canvasHeight / 2 + arrowSpacing;
      y += arrowSpacing
    ) {
      const totalField = fieldVecs.get(`[${x}, ${y}]`);
      const mag = arrowLength * totalField.mag();
      const angle = totalField.heading();
      arrow([x, y], mag, angle);
    }
  }

  if (showCharges) {
    for (const p of positiveCharges) {
      fill("red");
      circle(p.x, p.y, 10);
    }

    for (const n of negativeCharges) {
      fill("blue");
      circle(n.x, n.y, 10);
    }
  }
}
