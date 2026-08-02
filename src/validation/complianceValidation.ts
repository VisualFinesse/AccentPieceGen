import type { AccentMetrics } from "../types.js";
import { AccentComplianceError } from "../errors.js";

export function validateComplianceMetrics(metrics: AccentMetrics): void {
  if (metrics.maxOpacity > 0.55) {
    throw new AccentComplianceError("Opacity ceiling exceeded.");
  }
  if (metrics.perElementFootprint.some((item) => item.ratio > 0.18)) {
    throw new AccentComplianceError("Single accent footprint ceiling exceeded.");
  }
  if (metrics.combinedFootprintRatio > 0.35) {
    throw new AccentComplianceError("Combined accent footprint ceiling exceeded.");
  }
}
