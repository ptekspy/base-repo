export const buildE2EEmail = (prefix: string): string =>
  `${prefix}.${Date.now()}.${Math.random().toString(16).slice(2, 8)}@example.test`;

export const defaultPassword = "Password!12345";
