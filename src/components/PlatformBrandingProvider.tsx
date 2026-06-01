import { useEffect } from "react";
import { applyPlatformBranding } from "@/lib/platformBranding";

export function PlatformBrandingProvider() {
  useEffect(() => {
    applyPlatformBranding();

    const onStorage = () => applyPlatformBranding();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}
