function integerFromEnvironment(name: string, fallback: number): number {
  const parsed = Number(process.env[name]);
  return Number.isSafeInteger(parsed) && parsed >= 0 ? parsed : fallback;
}

export const runtime = Object.freeze({
  host: process.env.HOST ?? '127.0.0.1',
  port: integerFromEnvironment('PORT', 3001),
  logLevel: process.env.LOG_LEVEL ?? 'info',
  simulatedDelayMs: integerFromEnvironment('SEARCH_DELAY_MS', 70),
  expandedRecordCount: integerFromEnvironment('PAYMENT_RECORD_COUNT', 5000)
});
