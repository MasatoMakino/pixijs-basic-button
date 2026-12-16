import { describe, test, expect } from "vitest";
import { BasicClickButton } from "../src/index.js";
import { DummyPointerEvent } from "./DummyPointerEvent.js";
import { getTestMaterialSet, testMaterialVisible } from "./TestMaterial.js";

describe("BasicClickButton", () => {
  const mat = getTestMaterialSet();
  const dummyMat = getTestMaterialSet();
  const button = new BasicClickButton<string>(dummyMat);
  button.initMaterial(mat);
  button.buttonValue = "test button value";

  test("starts unfrozen", () => {
    expect(button.frozen).toBe(false);
  });

  test("an enabled button follows the pointer and returns to normal on pointerup after pointerout", () => {
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "normal_over");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    testMaterialVisible(mat, "normal");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "normal_down");

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "normal");
  });

  test("pointerup while the pointer is over the button shows the over material", () => {
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    expect(mat.normal.visible).toBe(false);
    expect(mat.over?.visible).toBe(true);
  });

  test("a disabled button shows the disable material for every pointer event until enableButton", () => {
    button.disableButton();
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "disable");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    testMaterialVisible(mat, "disable");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "disable");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "disable");
    button.enableButton();
    testMaterialVisible(mat, "normal");
  });

  test("a frozen button ignores pointer events", () => {
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    button.frozen = true;

    DummyPointerEvent.emitDummyPointerEvent(button, "pointerover");
    testMaterialVisible(mat, "normal");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerout");
    testMaterialVisible(mat, "normal");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerdown");
    testMaterialVisible(mat, "normal");
    DummyPointerEvent.emitDummyPointerEvent(button, "pointerup");
    testMaterialVisible(mat, "normal");

    button.frozen = false;
    testMaterialVisible(mat, "normal");
  });
});
