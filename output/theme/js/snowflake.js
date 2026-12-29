import { renderButton, renderCheckbox, renderField, renderSelect } from "./p5_utils.js";

const sketch = (p) => {
  let axisCount = 6;
  let showAxes = true;
  let mirror = false;
  let drawing = [];
  let lineColor = 0;
  let strokeWidth = 10;
  let canvasWidth = Math.floor(p.windowWidth * 0.75);
  let canvasHeight = Math.floor(p.windowHeight * 0.8);

  let canvasHeightField;
  let canvasWidthField;
  let axisCountSelect;
  let showAxesCheckbox;
  let mirrorCheckbox;
  let lineColorPicker;
  let strokeWidthField;

  p.setup = () => {
    const canvas = p.createCanvas(canvasWidth, canvasHeight);
    p.angleMode(p.DEGREES);

    canvasWidthField = renderField(p, {
      initValue: canvasWidth,
      parentId: "canvasWidthField",
      fieldLabelText: "Width: ",
    })

    canvasHeightField = renderField(p, {
      initValue: canvasHeight,
      parentId: "canvasHeightField",
      fieldLabelText: "Height: ",
    })

    axisCountSelect = renderSelect(p, {
      options: [2, 3, 4, 5, 6, 8, 10, 12],
      initValue: axisCount,
      parentId: "axisCountSelect",
      selectLabelText: "Axis Count: "
    })

    showAxesCheckbox = renderCheckbox(p, {
      initValue: showAxes,
      parentId: "showAxesCheckbox",
      checkboxLabelText: " show axes",
    })

    mirrorCheckbox = renderCheckbox(p, {
      initValue: mirror,
      parentId: "showAxesCheckbox",
      checkboxLabelText: " mirror",
    })

    const lineColorLabel = p.createSpan("Color: ");
    lineColorLabel.parent("lineColorPicker");
    lineColorLabel.class("label");
    lineColorPicker = p.createColorPicker("#000000");
    lineColorPicker.parent("lineColorPicker");

    strokeWidthField = renderField(p, {
      initValue: strokeWidth,
      parentId: "strokeWidthField",
      fieldLabelText: "Thickness: ",
    })

    renderButton(p, {
      buttonText: "apply",
      onMousePressed: apply,
    })

    renderButton(p, {
      buttonText: "clear",
      onMousePressed: () => drawing = [],
    })

    renderButton(p, {
      buttonText: "save",
      onMousePressed: () => p.save(canvas, "snowflake.png")
    })
  }

  function apply() {
    canvasWidth = Number(canvasWidthField.value());
    canvasHeight = Number(canvasHeightField.value());
    p.resizeCanvas(canvasWidth, canvasHeight);
    axisCount = Number(axisCountSelect.selected());
    showAxes = showAxesCheckbox.checked();
    mirror = mirrorCheckbox.checked();
    lineColor = lineColorPicker.value();
    strokeWidth = Number(strokeWidthField.value());
  }

  p.mouseDragged = () => {
    // Only register drawing on the canvas
    if (
      p.mouseX > 0 &&
      p.mouseX < canvasWidth &&
      p.mouseY > 0 &&
      p.mouseY < canvasHeight
    ) {
      const newCircle = {
        color: lineColor,
        x: p.mouseX - canvasWidth / 2,
        y: p.mouseY - canvasHeight / 2,
        d: strokeWidth,
      };
      drawing.push(newCircle);
    }
  }

  p.draw = () => {
    p.background(220);
    p.translate(canvasWidth / 2, canvasHeight / 2);

    for (let i = 0; i < axisCount; i++) {
      if (showAxes) {
        p.stroke(0);
        p.line(0, 0, 0, -(canvasHeight / 2));
      }
      for (const c of drawing) {
        p.fill(c.color);
        p.stroke(c.color);
        p.circle(c.x, c.y, c.d);

        if (mirror) {
          // mirrors across the y-axis
          p.applyMatrix(-1, 0, 0, 1, 0, 0);
          p.circle(c.x, c.y, c.d);
          // remove the mirror by mirroring again
          p.applyMatrix(-1, 0, 0, 1, 0, 0);
        }
      }
      p.rotate(360 / axisCount);
    }
  }
}

new p5(sketch, "canvas");