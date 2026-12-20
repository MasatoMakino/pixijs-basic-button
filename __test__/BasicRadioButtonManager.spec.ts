import { describe, test, expect, vi } from "vitest";
import { BasicRadioButton, BasicRadioButtonManager } from "../src/index.js";
import { getTestMaterialSet } from "./TestMaterial.js";

describe("BasicRadioButtonManager", () => {
  const spyWarn = vi.spyOn(console, "warn");
  spyWarn.mockImplementation((x) => x);

  const values = [0, "", null, { x: 0 }, undefined];
  const manager = new BasicRadioButtonManager<any>();
  values.forEach((val) => {
    manager.add(generateRadioButton(val));
  });

  test("starts with no selected button", () => {
    expect(manager.selected).toBeUndefined();
    expect(manager.selectedButtonValue).toBeUndefined();
  });

  test("selecting a button deselects the other buttons", () => {
    resetManager(manager);
    const buttonIndex = 0;
    manager.selected = manager.buttons[buttonIndex];
    expect(manager.selectedButtonValue).toBe(values[buttonIndex]);

    manager.buttons.forEach((btn, index) => {
      expect(btn.selection).toBe(buttonIndex === index);
    });
  });

  test("setting selected to undefined clears the selection", () => {
    resetManager(manager);
    const btn = manager.buttons[0];
    manager.selected = btn;
    expect(btn.selection).toBe(true);

    manager.selected = undefined;
    expect(manager.selected).toBeUndefined();
    expect(btn.selection).toBe(false);
  });

  test("selecting a button outside the manager warns", () => {
    resetManager(manager);
    const btn = generateRadioButton(null);
    manager.selected = btn;
    expect(spyWarn).toBeCalled();
    spyWarn.mockClear();
  });

  test("disableAll disables every button", () => {
    resetManager(manager);
    manager.disableAll();
    manager.buttons.forEach((btn) => {
      expect(btn.getButtonState()).toBe("disable");
    });
  });

  test("enableAll enables every button", () => {
    resetManager(manager);
    manager.enableAll();
    manager.buttons.forEach((btn) => {
      expect(btn.getButtonState()).toBe("normal");
    });
  });

  test("disableMouseAll stops pointer events on every button", () => {
    resetManager(manager);
    manager.disableMouseAll();
    manager.buttons.forEach((btn) => {
      expect(btn.eventMode).toBe("none");
    });
  });

  test("enableMouseAll restores pointer events on every button", () => {
    resetManager(manager);
    manager.enableMouseAll();
    manager.buttons.forEach((btn) => {
      expect(btn.eventMode).toBe("static");
    });
  });

  test("getButton finds a button by its value", () => {
    resetManager(manager);
    const buttonIndex = 0;
    const btn = manager.getButton(values[buttonIndex]);
    expect(btn).toBe(manager.buttons[buttonIndex]);
  });

  test("getButton returns null for an unknown value", () => {
    resetManager(manager);
    const btn = manager.getButton({ unexpect: true });
    expect(btn).toBeNull();
  });
});

function generateRadioButton(value?: any): BasicRadioButton {
  const mat = getTestMaterialSet();
  const btn = new BasicRadioButton(mat);
  if (value !== undefined) {
    btn.buttonValue = value;
  }
  return btn;
}

function resetManager(manager: BasicRadioButtonManager) {
  manager.enableAll();
  manager.enableMouseAll();
  manager.deselectAllButtons();
}
