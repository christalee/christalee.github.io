import { renderCheckbox, renderButton, renderSlider } from "./p5_utils.js";

const sketch = (p) => {
  const canvasWidth = Math.floor(p.windowWidth * 0.75);
  const canvasHeight = Math.floor(p.windowHeight * 0.8);
  const arrowLength = 500;
  const arrowSpacing = 25;
  const positiveCharges = [];
  const negativeCharges = [];
  let showCharges = true;
  let chargeSign = -1;

  let fieldVecs = new Map();

  p.setup = () => {
    const canvas = p.createCanvas(canvasWidth, canvasHeight);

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
        fieldVecs.set(`[${x}, ${y}]`, p.createVector(0, 0));
      }
    }

    // Toggle for pos/neg charge
    const negativeLabel = p.createSpan("- ");
    negativeLabel.parent("chargeSignToggle");
    negativeLabel.class("label");
    const chargeSignToggle = renderSlider(p, {
      lowerBound: -1,
      upperBound: 1,
      interval: 2,
      initValue: chargeSign,
      parentId: "chargeSignToggle",
    })
    const positiveLabel = p.createSpan(" +");
    positiveLabel.parent("chargeSignToggle");
    positiveLabel.class("label");
    chargeSignToggle.input(() => chargeSign = chargeSignToggle.value());

    // Toggle for show/hide charges
    const showChargesToggle = renderCheckbox(p, {
      initValue: showCharges,
      parentId: "showChargesToggle",
      checkboxLabelText: " show charges",
    })
    showChargesToggle.mouseClicked(() => showCharges = showChargesToggle.checked());

    // Save button
    renderButton(p, {
      buttonText: "save",
      onMousePressed: () => p.save(canvas, "fieldlines.png")
    })
  }

  function arrow(center, mag, angle) {
    const [centerX, centerY] = center;
    p.push();
    p.translate(centerX, centerY);
    p.rotate(angle - p.HALF_PI);
    p.line(0, -mag / 2, 0, mag / 2);
    p.line(0, mag / 2, -2, (mag / 2) - 2);
    p.line(0, mag / 2, +2, (mag / 2) - 2);
    p.pop();
  }

  p.mouseClicked = () => {
    if (
      p.mouseX > 0 &&
      p.mouseX < canvasWidth &&
      p.mouseY > 0 &&
      p.mouseY < canvasHeight
    ) {
      const newCharge = {
        x: p.mouseX - (canvasWidth / 2),
        // need to reflect across the x-axis, from +y to -y
        y: -(p.mouseY - (canvasHeight / 2)),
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
          if (chargeSign === 1) {
            distVec = p.createVector(newCharge.x - x, newCharge.y - y);
            positiveCharges.push(newCharge);
          } else {
            distVec = p.createVector(x - newCharge.x, y - newCharge.y);
            negativeCharges.push(newCharge);
          }
          const fieldVec = distVec.setMag(1 / distVec.mag());
          fieldVecs.get(`[${x}, ${y}]`).add(fieldVec);
        }
      }
    }
  }

  p.draw = () => {
    p.background(220);
    // translate and mirror across x-axis to use sane coordinates
    p.translate(canvasWidth / 2, canvasHeight / 2);
    p.applyMatrix(1, 0, 0, -1, 0, 0);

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
        const magnitude = arrowLength * totalField.mag();
        const angle = totalField.heading();
        arrow([x, y], magnitude, angle);
      }
    }

    if (showCharges) {
      for (const pos of positiveCharges) {
        p.fill("red");
        p.circle(pos.x, pos.y, 10);
      }

      for (const neg of negativeCharges) {
        p.fill("blue");
        p.circle(neg.x, neg.y, 10);
      }
    }
  }
}

new p5(sketch, "canvas");