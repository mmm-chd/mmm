export function computeServerClockOffset({
  requestStartedAt,
  responseReceivedAt,
  serverTime,
}) {
  const serverMs = Date.parse(serverTime);

  if (
    !Number.isFinite(serverMs) ||
    !Number.isFinite(requestStartedAt) ||
    !Number.isFinite(responseReceivedAt)
  ) {
    return 0;
  }

  const midpoint = (requestStartedAt + responseReceivedAt) / 2;
  return serverMs - midpoint;
}

export function remainingSecondsUntil(phaseEndsAt, nowMs, serverOffsetMs = 0) {
  const endsAt = Date.parse(phaseEndsAt);

  if (!Number.isFinite(endsAt)) return 0;

  const remaining = endsAt - (nowMs + serverOffsetMs);
  return Math.max(0, Math.ceil(remaining / 1000));
}

export function phaseEndDelayMs(phaseEndsAt, nowMs, serverOffsetMs = 0) {
  const endsAt = Date.parse(phaseEndsAt);

  if (!Number.isFinite(endsAt)) return null;

  return Math.max(0, endsAt - (nowMs + serverOffsetMs)) + 200;
}
