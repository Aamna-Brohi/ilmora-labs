export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
