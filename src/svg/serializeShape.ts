import type { AccentElement } from "../types.js";

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}

export function serializeShape(element: AccentElement): string {
  const x = element.transform.x;
  const y = element.transform.y;
  const scale = element.transform.scale;
  const rotation = element.transform.rotation;
  const opacity = element.style.opacity;
  const fill = element.style.fill ?? "none";
  const stroke = element.style.stroke ?? "none";
  const strokeWidth = element.style.strokeWidth ?? 0;

  const transform = `translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(rotation)}) scale(${fmt(scale)})`;

  if (element.shape === "circle") {
    return `<circle cx="0" cy="0" r="${fmt(element.bbox.width / 2)}" transform="${transform}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(strokeWidth)}" opacity="${fmt(opacity)}" />`;
  }
  if (element.shape === "rect") {
    return `<rect x="${fmt(-element.bbox.width / 2)}" y="${fmt(-element.bbox.height / 2)}" width="${fmt(element.bbox.width)}" height="${fmt(element.bbox.height)}" transform="${transform}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(strokeWidth)}" opacity="${fmt(opacity)}" />`;
  }
  if (element.shape === "line") {
    const half = element.bbox.width / 2;
    return `<line x1="${fmt(-half)}" y1="0" x2="${fmt(half)}" y2="0" transform="${transform}" stroke="${stroke === "none" ? fill : stroke}" stroke-width="${fmt(Math.max(strokeWidth, 1))}" opacity="${fmt(opacity)}" />`;
  }
  const halfW = element.bbox.width / 2;
  const halfH = element.bbox.height / 2;
  return `<polygon points="0,${fmt(-halfH)} ${fmt(halfW)},${fmt(halfH)} ${fmt(-halfW)},${fmt(halfH)}" transform="${transform}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(strokeWidth)}" opacity="${fmt(opacity)}" />`;
}
