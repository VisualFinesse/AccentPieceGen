export class AccentConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AccentConfigError";
  }
}

export class AccentComplianceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AccentComplianceError";
  }
}
