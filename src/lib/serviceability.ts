/**
 * Delivery serviceability — integration point for the delivery phase (6B).
 *
 * Nothing here pretends to know where we deliver. Until a real source is
 * configured, every valid pincode returns "not-configured". To go live,
 * either fill SERVICEABLE_PINCODES with operations-approved data or replace
 * `checkServiceability` with an API call; the UI already handles every state.
 */

export type ServiceabilityStatus = "invalid" | "not-configured" | "serviceable" | "unserviceable";

export interface ServiceabilityResult {
  status: ServiceabilityStatus;
  pincode: string;
  /** e.g. "2–3 days" — only when verified. */
  estimate?: string;
  /** True if chilled delivery (fresh batters) is available for this pincode. */
  refrigerated?: boolean;
}

/** Operations-approved pincodes. EMPTY until the business supplies real data. */
export const SERVICEABLE_PINCODES: Record<string, { estimate?: string; refrigerated?: boolean }> = {};

/** Set to true once SERVICEABLE_PINCODES (or the API) is the real source of truth. */
export const SERVICEABILITY_CONFIGURED = false;

export const isValidPincode = (v: string) => /^[1-9][0-9]{5}$/.test(v.trim());

export async function checkServiceability(raw: string): Promise<ServiceabilityResult> {
  const pincode = raw.trim();
  if (!isValidPincode(pincode)) return { status: "invalid", pincode };
  if (!SERVICEABILITY_CONFIGURED) return { status: "not-configured", pincode };
  const hit = SERVICEABLE_PINCODES[pincode];
  return hit ? { status: "serviceable", pincode, ...hit } : { status: "unserviceable", pincode };
}
