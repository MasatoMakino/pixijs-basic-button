import { describe, test, expect } from "vitest";
import { BasicCheckButton } from "../src/index.js";
import { DummyPointerEvent } from "./DummyPointerEvent.js";
import { getTestMaterialSet, testMaterialVisible } from "./TestMaterial.js";

describe("BasicCheckButton", () => {
  const mat = getTestMaterialSet();
  const button = new BasicCheckButton<string>(mat);
  button.buttonValue = "test check button value";

  test("starts unfrozen and deselected", () => {
    expect(button.frozen).toBe(false);
    expect(button.selection).toBeFalsy();
  });

  test("a deselected button follows the pointer, and pointerup after pointerdown selects it once", () => {
    button.deselectButton();
    expect(button.getButtonState()).toBe("normal");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "normal_over");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    testMaterialVisible(mat, "normal");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "normal_down");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "select");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "select");
  });

  test("a selected button follows the pointer, and pointerup after pointerdown deselects it", () => {
    button.selectButton();
    expect(button.getButtonState()).toBe("select");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "select_over");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    testMaterialVisible(mat, "select");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "select_down");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "normal");
  });

  test("a disabled button shows the disable material for every pointer event", () => {
    button.deselectButton();
    button.disableButton();
    expect(button.getButtonState()).toBe("disable");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "disable");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    testMaterialVisible(mat, "disable");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "disable");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "disable");
  });

  test("enableButton restores the normal or the select state", () => {
    button.enableButton();
    expect(button.getButtonState()).toBe("normal");

    button.selectButton();
    button.enableButton();
    expect(button.getButtonState()).toBe("select");

    button.deselectButton();
  });

  test("selectButton and deselectButton keep the hover state of the pointer", () => {
    button.deselectButton();
    expect(button.getButtonState()).toBe("normal");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    button.deselectButton();
    testMaterialVisible(mat, "normal_over");

    button.selectButton();
    testMaterialVisible(mat, "select_over");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    button.deselectButton();
    testMaterialVisible(mat, "normal");
  });
});
