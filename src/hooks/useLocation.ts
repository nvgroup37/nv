"use client";

import { createPersistedStore, useStore } from "@/lib/store";
export { isValidPincode, checkServiceability } from "@/lib/serviceability";

export interface DeliveryLocation {
  pincode: string;
  label: string;
}

/** Default label shown in the design until the customer sets a pincode. */
const DEFAULT: DeliveryLocation = { pincode: "", label: "Hyderabad, Telangana" };

const locationStore = createPersistedStore<DeliveryLocation>("nv-location-v1", DEFAULT);

export function useDeliveryLocation() {
  const location = useStore(locationStore);
  return {
    location,
    setPincode: (pincode: string) => locationStore.set({ pincode, label: `PIN ${pincode}` }),
  };
}
