"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Info, Snowflake, Truck, XCircle, AlertTriangle } from "lucide-react";
import { checkServiceability, type ServiceabilityResult } from "@/lib/serviceability";
import { useDeliveryLocation } from "@/hooks/useLocation";

export function ServiceabilityMessage({ result, refrigerated }: { result: ServiceabilityResult; refrigerated?: boolean }) {
  const box = "mt-3 flex gap-2.5 rounded-lg px-3.5 py-3 text-[13.5px] leading-snug";
  switch (result.status) {
    case "invalid":
      return (
        <p role="alert" className={`${box} bg-danger/8 text-danger`}>
          <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          Please enter a valid 6-digit Indian pincode.
        </p>
      );
    case "not-configured":
      return (
        <p role="status" className={`${box} bg-gold-soft/70 text-ink`}>
          <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden />
          <span>
            <strong className="text-navy">Pincode {result.pincode} saved.</strong> Live delivery checks aren&apos;t connected yet — we&apos;ll
            confirm delivery to this pincode{refrigerated ? ", including chilled delivery for fresh batter," : ""} at checkout.
          </span>
        </p>
      );
    case "serviceable":
      if (refrigerated && !result.refrigerated)
        return (
          <p role="status" className={`${box} bg-danger/8 text-ink`}>
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
            We deliver to {result.pincode}, but chilled delivery for fresh batters isn&apos;t available there yet.
          </p>
        );
      return (
        <p role="status" className={`${box} bg-success/10 text-ink`}>
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
          <span>
            <strong className="text-success">Delivers to {result.pincode}</strong>
            {result.estimate ? ` · Estimated ${result.estimate}` : ""}
          </span>
        </p>
      );
    case "unserviceable":
      return (
        <p role="status" className={`${box} bg-danger/8 text-ink`}>
          <XCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
          Sorry, we don&apos;t deliver to {result.pincode} yet.
        </p>
      );
  }
}

export function DeliveryChecker({ refrigerated }: { refrigerated: boolean }) {
  const { location, setPincode } = useDeliveryLocation();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<ServiceabilityResult | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const r = await checkServiceability(value);
    setResult(r);
    if (r.status !== "invalid") setPincode(r.pincode);
  };

  return (
    <div className="rounded-[12px] bg-soft px-4 py-4 ring-1 ring-[#e6eef6]">
      <div className="flex items-start gap-3">
        <Truck className="mt-0.5 size-6 shrink-0 text-navy sm:size-7" strokeWidth={1.7} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] text-ink">
            Deliver to <strong className="text-navy">{location.label}</strong>
          </p>
          <form onSubmit={submit} noValidate className="mt-2.5 flex gap-2">
            <label htmlFor="pdp-pincode" className="sr-only">
              Enter PIN code
            </label>
            <input
              id="pdp-pincode"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter PIN code"
              aria-invalid={result?.status === "invalid"}
              className="h-10 min-w-0 flex-1 rounded-lg bg-white px-3.5 text-[14px] tracking-wider outline-none ring-1 ring-line focus:ring-blue/50"
            />
            <button type="submit" className="h-10 shrink-0 rounded-lg bg-navy px-4 text-[14px] sm:px-5 font-semibold text-white transition hover:bg-blue">
              Check
            </button>
          </form>
          {result && <ServiceabilityMessage result={result} refrigerated={refrigerated} />}
          {refrigerated && (
            <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-snug text-blue">
              <Snowflake className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              Fresh, refrigerated product — chilled delivery only in select areas. Keep refrigerated on arrival.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
