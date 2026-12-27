const buildEnv = (import.meta as unknown as { env: Record<string, string | undefined> }).env ?? {};

export function serverEnvValue(...keys: string[]): string | undefined {
  for (const key of keys) {
    const buildValue = buildEnv[key];
    if (buildValue) return buildValue;

    const runtimeValue = typeof process !== "undefined" ? process.env[key] : undefined;
    if (runtimeValue) return runtimeValue;
  }
  return undefined;
}
