const RETRYABLE_TRANSACTION_CODES = new Set(["P2024", "P2028", "P2034"]);

/** Prisma errors that are safe to retry inside an idempotent operation. */
export function isRetryableTransactionError(error) {
  return RETRYABLE_TRANSACTION_CODES.has(error?.code);
}

export function waitBeforeTransactionRetry(attempt) {
  return new Promise((resolve) => setTimeout(resolve, 25 * (attempt + 1)));
}
