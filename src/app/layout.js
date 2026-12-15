import "./globals.css";
import { sans, serif, mono } from "@/lib/fonts";
import { meta } from "@/lib/seo";
import { DEFAULTS } from "@/data/site";

export const metadata = meta();
export const viewport = { width: "device-width", initialScale: 1, themeColor: DEFAULTS.SITE.themeColor, colorScheme: "dark" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="bg-surface font-body text-on-surface antialiased">{children}</body>
    </html>
  );
}
