import { isWorkStateMessage } from "@techcom/shared";

/**
 * Return the message if it is a valid WORK_STATE message from our extension, else null.
 * @param {MessageEvent | { source: unknown, origin: string, data: unknown } | null} event
 * @param {{ windowRef: unknown, origin: string }} context
 * @returns {import("@techcom/shared").WorkStateMessage | null}
 */
export function parseWorkStateEvent(event, { windowRef, origin }) {
  if (!event) return null;
  if (event.source !== windowRef) return null;
  if (event.origin !== origin) return null;
  return isWorkStateMessage(event.data) ? event.data : null;
}