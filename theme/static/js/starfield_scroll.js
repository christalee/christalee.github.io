import { renderButton, renderField, renderSlider } from "./p5_utils.js";

const sketch = (p) => {
  let stars = [];
  const delay = 1;
  let time = 1;
  let canvasWidth = Math.floor(p.windowWidth * 0.75);
  let canvasHeight = Math.floor(p.windowHeight * 0.8);
  let fontSize = 14;
  let paused = false;

  let pauseButton;
  let canvasHeightField;
  let canvasWidthField;
  let fontSizeSlider;

  p.setup = () => {
    const canvas = p.createCanvas(canvasWidth, canvasHeight);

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

    fontSizeSlider = renderSlider(p, {
      lowerBound: 8,
      upperBound: 24,
      interval: 2,
      initValue: fontSize,
      parentId: "fontSizeSlider",
      sliderLabelText: "font size: "
    })

    renderButton(p, {
      buttonText: "apply",
      onMousePressed: apply,
    })

    pauseButton = renderButton(p, {
      buttonText: "pause",
      onMousePressed: pause,
    })

    renderButton(p, {
      buttonText: "clear",
      onMousePressed: () => stars = [],
    })

    renderButton(p, {
      buttonText: "save",
      onMousePressed: () => p.save(canvas,
        "starfield_scroll.png")
    })
  }

  function apply() {
    canvasWidth = Number(canvasWidthField.value());
    canvasHeight = Number(canvasHeightField.value());
    fontSize = fontSizeSlider.value();
    p.resizeCanvas(canvasWidth, canvasHeight);
  }

  function pause() {
    paused = !paused;
    if (paused) {
      pauseButton.html("unpause");
    } else {
      pauseButton.html("pause");
    }
  }

  p.draw = () => {
    p.background(220);
    p.fill(0);
    p.textSize(fontSize);
    p.textFont("Courier New");

    time += paused ? 0 : 1 / 60;

    if (time > delay) {
      let currLine = "";
      let currChar;
      // textWidth is the easiest way to figure out how long the line is
      while (p.textWidth(currLine) < canvasWidth) {
        const flip = Math.random();
        if (flip > 0.5) {
          currChar = "*";
        } else {
          currChar = " ";
        }
        currLine += currChar;
      }

      if (stars.length > Math.floor(canvasHeight / fontSize)) {
        stars = stars.slice(1);
      }
      stars.push(currLine);
      time = 0;
    }
    for (let i = 0; i < stars.length; i++) {
      p.text(stars[i], 0, i * fontSize + 1);
    }
  }
}

new p5(sketch, "canvas");