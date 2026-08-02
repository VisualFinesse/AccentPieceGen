import type { AccentConfig, AccentElement, AccentStrategy } from "../types.js";
import type { Rng } from "../rng.js";

export interface StrategyContext {
  config: AccentConfig;
  rng: Rng;
  strategy: AccentStrategy;
}

export type StrategyGenerator = (context: StrategyContext) => AccentElement[];
