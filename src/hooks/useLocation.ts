"use client";

import { createPersistedStore, useStore } from "@/lib/store";

export interface DeliveryLocation {
  pincode: string;
  label: string;
}

/** Default label shown in the design until the customer sets a pincode. */
const DEFAULT: DeliveryLocation = { pincode: "", label: "Hyderabad, Telangana" };

const locationStore = createPersistedStore<DeliveryLocation>("nv-location-v1", DEFAULT);

export const isValidPincode = (v: string) => /^[1-9][0-9]{5}$/.test(v.trim());

/**
 * Serviceability is NOT checked against any real network in Phase 1.
 * Plug the delivery-partner API in here later; components already await it.
 */
export async function checkServiceability(pincode: string): Promise<{ status: "unverified"; pincode: string }> {
  return { status: "unverified", pincode };
}

export function useDeliveryLocation() {
  const location = useStore(locationStore);
  return {
    location,
    setPincode: (pincode: string) => locationStore.set({ pincode, label: `PIN ${pincode}` }),
  };
}
