/**
 * Collision-resistant ids that work in every runtime LUMINA targets
 * (secure contexts, plain-http LAN dev, older WebViews).
 */
export function createId(prefix?: string): string {
  let value: string;
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    value = crypto.randomUUID();
  } else {
    const time = Date.now().toString(36);
    const random = Math.random().toString(36).slice(2, 10);
    const extra = Math.random().toString(36).slice(2, 10);
    value = `${time}-${random}-${extra}`;
  }
  return prefix ? `${prefix}_${value}` : value;
}
