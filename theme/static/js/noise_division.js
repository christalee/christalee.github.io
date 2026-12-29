import { range, renderField, renderSlider, renderButton } from "./p5_utils.js";

const sketch = (p) => {
    let canvasWidth = Math.floor(p.windowWidth * 0.75);
    let canvasHeight = Math.floor(p.windowHeight * 0.8);
    let sketchSeed = 0;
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
    let sketchSeedField;
    let numColorsSlider;
    let strokeWidthSlider;
    let noiseScaleField;
    let yStepField;
    let yScaleField;
    let xClipBoundField;

    const COLORS = ["blue", "red", "green", "yellow", "cyan", "magenta"]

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

        marginField = renderField(p, {
            initValue: margin,
            parentId: "marginField",
            fieldLabelText: "Margin: ",
            fieldType: "number",
        })

        sketchSeedField = renderField(p, {
            initValue: sketchSeed,
            parentId: "randomSeedField",
            fieldLabelText: "Random Seed: ",
            fieldType: "number",
        })

        noiseScaleField = renderField(p, {
            initValue: noiseScale,
            parentId: "noiseScaleField",
            fieldLabelText: "Noise Scale: ",
        })

        numColorsSlider = renderSlider(p, {
            lowerBound: 1,
            upperBound: 6,
            initValue: numColors,
            parentId: "numColorsSlider",
            sliderLabelText: "# of colors: "
        });

        strokeWidthSlider = renderSlider(p, {
            lowerBound: 1,
            upperBound: 10,
            initValue: strokeWidth,
            parentId: "strokeWidthSlider",
            sliderLabelText: "stroke width: "
        })

        xClipBoundField = renderField(p, {
            initValue: xClipBound,
            parentId: "xClipBoundField",
            fieldLabelText: "X-Clip Width: ",
            fieldType: "number",
        })


        yStepField = renderField(p, {
            initValue: yStep,
            parentId: "yStepField",
            fieldLabelText: "Y-Step: ",
            fieldType: "number",
        })

        yScaleField = renderField(p, {
            initValue: yScale,
            parentId: "yScaleField",
            fieldLabelText: "Y-Scale: ",
            fieldType: "number",
        })

        renderButton(p, {
            buttonText: "apply",
            onMousePressed: apply,
        })

        renderButton(p, {
            buttonText: "save",
            onMousePressed: () => p.save(canvas, "noise_division.png"),
        })

        p.noLoop();
    }

    function apply() {
        canvasWidth = Number(canvasWidthField.value());
        canvasHeight = Number(canvasHeightField.value());
        p.resizeCanvas(canvasWidth, canvasHeight);
        margin = Number(marginField.value());
        sketchSeed = Number(sketchSeedField.value());
        numColors = numColorsSlider.value();
        strokeWidth = strokeWidthSlider.value();
        noiseScale = Number(noiseScaleField.value());
        xClipBound = Number(xClipBoundField.value());
        yStep = Number(yStepField.value());
        yScale = Number(yScaleField.value());
    }

    p.draw = () => {
        p.background(220);
        p.strokeWeight(strokeWidth);
        p.noiseSeed(sketchSeed);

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
            p.stroke(strokeColor);
            // fill at 0.5 opacity for blending
            const fillColor = p.color(strokeColor);
            fillColor.setAlpha(128);
            p.fill(fillColor);
            p.beginShape();
            for (let j of range(xRange.length)) {
                const x = xRange[j]

                if (x < xBoundL || x > xBoundR) {
                    p.vertex(x, y);
                } else {
                    const ySine = p.map(x, xBoundR, xBoundL, 0, p.PI);
                    const perlin = p.noise(x * noiseScale, y);
                    p.vertex(x, y - perlin * p.sin(ySine) * yScale);
                }
            }
            p.endShape();
        }
    }
}

new p5(sketch, "canvas");
