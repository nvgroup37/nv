"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { MapPin, Info } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { checkServiceability, isValidPincode, useDeliveryLocation } from "@/hooks/useLocation";
import { toast } from "@/components/ui/Toast";

/* Global open-state so the header and the Delivery section can both open it. */
let open = false;
const ls = new Set<() => void>();
export const openLocationDialog = () => {
  open = true;
  ls.forEach((l) => l());
};
const close = () => {
  open = false;
  ls.forEach((l) => l());
};
const sub = (l: () => void) => {
  ls.add(l);
  return () => ls.delete(l);
};

export function LocationDialog() {
  const isOpen = useSyncExternalStore(sub, () => open, () => false);
  const { location, setPincode } = useDeliveryLocation();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const pin = value.trim();
    if (!isValidPincode(pin)) {
      setError("Please enter a valid 6-digit Indian pincode.");
      setResult(null);
      return;
    }
    setError("");
    setBusy(true);
    const res = await checkServiceability(pin);
    setBusy(false);
    setPincode(res.pincode);
    setResult(res.pincode);
    toast(`Delivery pincode set to ${res.pincode}`, "info");
  };

  const handleClose = () => {
    close();
    setResult(null);
    setError("");
  };

  return (
    <Modal open={isOpen} onClose={handleClose} title="Check delivery serviceability">
      <form onSubmit={submit} noValidate>
        <label htmlFor="pincode" className="mb-2 block text-sm font-medium text-ink">
          Enter your pincode
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-blue" aria-hidden />
            <input
              id="pincode"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
              placeholder={location.pincode || "e.g. 500081"}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "pincode-error" : undefined}
              className="h-11 w-full rounded-lg border border-line bg-soft pl-9 pr-3 text-[15px] tracking-wider outline-none transition focus:border-blue focus:bg-white"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="h-11 rounded-lg bg-navy px-5 text-sm font-semibold text-white transition hover:bg-blue disabled:opacity-60"
          >
            {busy ? "Checking…" : "Check"}
          </button>
        </div>
        {error && (
          <p id="pincode-error" className="mt-2 text-sm text-danger">
            {error}
          </p>
        )}
      </form>

      {result && (
        <div className="mt-4 rounded-xl border border-gold/40 bg-gold-soft/60 p-4 text-sm text-ink">
          <p className="font-semibold text-navy">Pincode {result} saved</p>
          <p className="mt-1 text-muted">
            Live delivery availability isn&apos;t connected yet. We&apos;ll confirm whether we deliver to this pincode,
            and the delivery options available, at checkout.
          </p>
        </div>
      )}

      <p className="mt-5 flex items-start gap-2 text-xs text-muted">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Refrigerated delivery for fresh batters is limited to select areas.
      </p>
    </Modal>
  );
}
