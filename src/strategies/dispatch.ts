import type { AccentStrategy } from "../types.js";
import type { StrategyGenerator } from "./types.js";
import { generateCluster } from "./cluster.js";
import { generateScatter } from "./scatter.js";
import { generateConnector } from "./connector.js";
import { generateBleed } from "./bleed.js";
import { generateEcho } from "./echo.js";
import { AccentConfigError } from "../errors.js";

const GENERATORS: Record<AccentStrategy, StrategyGenerator> = {
  cluster: generateCluster,
  scatter: generateScatter,
  connector: generateConnector,
  bleed: generateBleed,
  echo: generateEcho,
};

export function dispatchStrategy(strategy: AccentStrategy): StrategyGenerator {
  const generator = GENERATORS[strategy];
  if (!generator) {
    throw new AccentConfigError(`No strategy generator for: ${strategy}`);
  }
  return generator;
}
