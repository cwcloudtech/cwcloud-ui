import { toast } from "react-toastify";

// The flag emoji of an ISO 3166-1 alpha-2 country code ("" when unknown).
export const flagOf = (countryCode: string | undefined) => {
  if (!countryCode || !/^[A-Za-z]{2}$/.test(countryCode)) return "";
  return String.fromCodePoint(...countryCode.toUpperCase().split("").map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
};

export const locationOf = (geo: { city: string; region: string; country: string; } | null) => {
  if (!geo) return "";
  return [geo.city, geo.region !== geo.city ? geo.region : null, geo.country].filter(Boolean).join(", ");
};

// An ip used by an admin account can't be banned (the API refuses it too).
export const isAdminLinked = (row: any) => (row && row.users ? row.users.some((u: any) => u.is_admin) : false);

export const copyText = (value: any, message: string) => {
  if (!navigator.clipboard || !value) return;
  navigator.clipboard.writeText(value).then(() => toast.success(message)).catch(() => {});
};
