import { describe, test, expect, vi } from "vitest";
import { TextStyle, TextStyleOptions } from "pixi.js";
import { BasicClickButton } from "../src/index.js";
import { getTestLabelColorSet, getTestMaterialSet } from "./TestMaterial.js";

describe("BasicClickButton", () => {
  const mat = getTestMaterialSet();
  const labelColor = getTestLabelColorSet();
  const button = new BasicClickButton(mat);

  let index: number;

  const spyWarn = vi.spyOn(console, "warn");
  spyWarn.mockImplementation((x) => x);

  test("setLabel warns when the button has no label yet", () => {
    button.setLabel(Number.MAX_VALUE, "updated label");
    expect(spyWarn).toBeCalled();
    spyWarn.mockClear();
  });

  test("addLabel accepts a TextStyle and returns the index of the label", () => {
    index = button.addLabel(0, 0, "test", new TextStyle(), labelColor);
    expect(button.getLabel(index)).toBeTruthy();
  });

  test("addLabel accepts TextStyleOptions", () => {
    index = button.addLabel(0, 0, "test", { fill: 0xff0000 }, labelColor);
    expect(button.getLabel(index)).toBeTruthy();
  });

  test("setLabel replaces the text of the label at the index", () => {
    const labelString = "updated label";
    button.setLabel(index, labelString);
    expect(button.getLabel(index)).toBe(labelString);
  });

  test("setLabel warns for an index without a label", () => {
    button.setLabel(Number.MAX_VALUE, "updated label");
    expect(spyWarn).toBeCalled();
    spyWarn.mockClear();
  });
});
