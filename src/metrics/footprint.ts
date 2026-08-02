import type { Canvas } from "../types.js";

export function footprintRatio(canvas: Canvas, width: number, height: number): number {
  const canvasArea = canvas.width * canvas.height;
  if (canvasArea === 0) {
    return 0;
  }
  return (Math.max(0, width) * Math.max(0, height)) / canvasArea;
}

export function aggregateFootprints(values: Array<{ elementId: string; ratio: number }>): number {
  return values.reduce((sum, item) => sum + item.ratio, 0);
}
