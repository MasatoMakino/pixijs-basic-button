import { Container, ContainerEvents } from "pixi.js";

export class DummyPointerEvent {
  static emitDummyPointerEvent(
    button: Container,
    type: keyof ContainerEvents<Container>,
  ): void {
    button.emit(type, { type } as any);
  }
}
