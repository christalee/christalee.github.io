export function range(start, end, step = 1) {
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

export function renderField(p, { initValue, parentId, fieldLabelText, fieldType = "text" }) {
  const fieldLabel = p.createSpan(fieldLabelText);
  fieldLabel.parent(parentId);
  fieldLabel.class("label");
  const field = p.createInput(String(initValue), fieldType);
  field.parent(parentId);
  field.class("textInput");

  return field;
}

export function renderSlider(p, { lowerBound, upperBound, interval = 1, initValue, parentId, sliderLabelText = '' }) {
  const slider = p.createSlider(lowerBound, upperBound, initValue, interval);
  slider.parent(parentId);
  let sliderLabel;
  if (sliderLabelText.length > 0) {
    sliderLabel = p.createP(`${sliderLabelText}${slider.value()}`);
    sliderLabel.parent(parentId);
    slider.input(() =>
      sliderLabel.html(`${sliderLabelText}${slider.value()}`),
    );
  }

  return slider;
}

export function renderButton(p, {
  buttonText, onMousePressed
}) {
  const button = p.createButton(buttonText);
  button.parent("buttons");
  // This handles both mouse clicks and Enter/Space keypresses
  button.elt.addEventListener("click", onMousePressed);

  return button;
}

export function renderCheckbox(p, {
  initValue, parentId, checkboxLabelText
}) {
  const checkbox = p.createCheckbox(checkboxLabelText, initValue);
  checkbox.parent(parentId);

  return checkbox;
}

export function renderSelect(p, {
  options, initValue, parentId, selectLabelText
}) {
  const selectLabel = p.createSpan(selectLabelText);
  selectLabel.parent(parentId);
  const select = p.createSelect();
  options.forEach((n) => select.option(n));
  select.selected(initValue);
  select.parent(parentId);

  return select;
}