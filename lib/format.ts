const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const compact = new Intl.NumberFormat("en-IN", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const grouped = new Intl.NumberFormat("en-IN");

export const formatINR = (n: number) => inr.format(n);
export const formatCompact = (n: number) => compact.format(n);
export const formatNumber = (n: number) => grouped.format(n);

/** Fixed locale and time zone so server and client render the same string. */
export function formatEventDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function lowestPrice(prices: { earlyBird: number; regular: number; vip: number }) {
  return Math.min(prices.earlyBird, prices.regular, prices.vip);
}
