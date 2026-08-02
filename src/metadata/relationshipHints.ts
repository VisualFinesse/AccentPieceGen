import type { AccentElement } from "../types.js";

export function addRelationshipHints(elements: AccentElement[]): AccentElement[] {
  return elements.map((element, index) => ({
    ...element,
    relationshipHints: {
      anchorId: index > 0 ? elements[index - 1]?.id : undefined,
      linkedTo: index + 1 < elements.length ? [elements[index + 1].id] : undefined,
      sequenceIndex: index,
      groupId: element.strategy,
    },
  }));
}
