import { describe, test, expect } from "vitest";
import { BasicRadioButton } from "../src/index.js";
import { DummyPointerEvent } from "./DummyPointerEvent.js";
import { getTestMaterialSet, testMaterialVisible } from "./TestMaterial.js";

describe("BasicRadioButton", () => {
  const mat = getTestMaterialSet();
  const button = new BasicRadioButton<string>(mat);
  button.buttonValue = "test radio button value";

  test("starts unfrozen and deselected", () => {
    expect(button.frozen).toBe(false);
    expect(button.selection).toBeFalsy();
  });
  test("selectButton shows the select material, and a repeated selectButton keeps it", () => {
    resetButton(button);

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "normal_over");

    button.selectButton();
    testMaterialVisible(mat, "select");
    button.selectButton();
    testMaterialVisible(mat, "select");
  });

  test("a selected radio button ignores pointerdown", () => {
    resetButton(button);

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "normal_over");

    button.selectButton();

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "select");
  });

  test("selectButton on a disabled button keeps the disable material", () => {
    resetButton(button);

    button.disableButton();
    button.selectButton();
    testMaterialVisible(mat, "disable");
  });
});

function resetButton(button: BasicRadioButton): void {
  button.deselectButton();
  button.enableButton();

  DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
}
