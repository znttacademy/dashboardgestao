export const DEFAULT_PLATFORM_LOGO = "/zntt-logo.png";

export const BRANDING_STORAGE_KEYS = {
  logoDataUrl: "platformLogoDataUrl",
  logoSize: "platformLogoSize",
  accentColor: "platformAccentColor",
  accentGradientTo: "platformAccentGradientTo",
  useGradient: "platformUseGradient",
  fontFamily: "platformFontFamily",
  fontColor: "platformFontColor",
};

export const DEFAULT_BRANDING = {
  logoSize: 150,
  accentColor: "#52e038",
  accentGradientTo: "#2f7d1f",
  useGradient: false,
  fontFamily: "Inter, system-ui, sans-serif",
  fontColor: "",
};

export type PlatformBranding = {
  logoDataUrl: string;
  logoSize: number;
  accentColor: string;
  accentGradientTo: string;
  useGradient: boolean;
  fontFamily: string;
  fontColor: string;
};

function hexToHsl(hex: string) {
  const clean = hex.replace("#", "");
  const normalized = clean.length === 3
    ? clean.split("").map((char) => char + char).join("")
    : clean.padEnd(6, "0").slice(0, 6);

  const r = parseInt(normalized.slice(0, 2), 16) / 255;
  const g = parseInt(normalized.slice(2, 4), 16) / 255;
  const b = parseInt(normalized.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function getContrastForeground(hex: string) {
  const clean = hex.replace("#", "");
  const normalized = clean.length === 3
    ? clean.split("").map((char) => char + char).join("")
    : clean.padEnd(6, "0").slice(0, 6);
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "222 47% 11%" : "0 0% 100%";
}

export function readPlatformBranding(): PlatformBranding {
  if (typeof window === "undefined") {
    return { logoDataUrl: "", ...DEFAULT_BRANDING };
  }

  return {
    logoDataUrl: localStorage.getItem(BRANDING_STORAGE_KEYS.logoDataUrl) || "",
    logoSize: Number(localStorage.getItem(BRANDING_STORAGE_KEYS.logoSize) || DEFAULT_BRANDING.logoSize),
    accentColor: localStorage.getItem(BRANDING_STORAGE_KEYS.accentColor) || DEFAULT_BRANDING.accentColor,
    accentGradientTo: localStorage.getItem(BRANDING_STORAGE_KEYS.accentGradientTo) || DEFAULT_BRANDING.accentGradientTo,
    useGradient: localStorage.getItem(BRANDING_STORAGE_KEYS.useGradient) === "true",
    fontFamily: localStorage.getItem(BRANDING_STORAGE_KEYS.fontFamily) || DEFAULT_BRANDING.fontFamily,
    fontColor: localStorage.getItem(BRANDING_STORAGE_KEYS.fontColor) || DEFAULT_BRANDING.fontColor,
  };
}

export function savePlatformBranding(values: Partial<PlatformBranding>) {
  if (typeof window === "undefined") return;

  Object.entries(values).forEach(([key, value]) => {
    const storageKey = BRANDING_STORAGE_KEYS[key as keyof typeof BRANDING_STORAGE_KEYS];
    if (!storageKey) return;
    if (value === "" || value === null || value === undefined) {
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, String(value));
    }
  });

  applyPlatformBranding(readPlatformBranding());
  window.dispatchEvent(new CustomEvent("platform-branding-change"));
}

export function resetPlatformBranding() {
  if (typeof window === "undefined") return;
  Object.values(BRANDING_STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  applyPlatformBranding(readPlatformBranding());
  window.dispatchEvent(new CustomEvent("platform-branding-change"));
}

export function applyPlatformBranding(values = readPlatformBranding()) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const accent = values.accentColor || DEFAULT_BRANDING.accentColor;
  const gradientTo = values.accentGradientTo || DEFAULT_BRANDING.accentGradientTo;

  root.style.setProperty("--brand-logo-width", `${values.logoSize || DEFAULT_BRANDING.logoSize}px`);
  root.style.setProperty("--platform-logo-url", `url("${values.logoDataUrl || DEFAULT_PLATFORM_LOGO}")`);
  root.style.setProperty("--primary", hexToHsl(accent));
  root.style.setProperty("--ring", hexToHsl(accent));
  root.style.setProperty("--sidebar-primary", hexToHsl(accent));
  root.style.setProperty("--primary-foreground", getContrastForeground(accent));
  root.style.setProperty("--sidebar-primary-foreground", getContrastForeground(accent));
  root.style.setProperty("--platform-accent-solid", accent);
  root.style.setProperty("--platform-accent-gradient", values.useGradient ? `linear-gradient(135deg, ${accent}, ${gradientTo})` : accent);
  root.style.setProperty("--platform-font-family", values.fontFamily || DEFAULT_BRANDING.fontFamily);

  if (values.fontColor) {
    root.style.setProperty("--foreground", hexToHsl(values.fontColor));
    root.style.setProperty("--card-foreground", hexToHsl(values.fontColor));
    root.style.setProperty("--popover-foreground", hexToHsl(values.fontColor));
  } else {
    root.style.removeProperty("--foreground");
    root.style.removeProperty("--card-foreground");
    root.style.removeProperty("--popover-foreground");
  }
}
