import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "./globals.css";

export const metadata: Metadata = { title: { default: "TaapCraft demo", template: "%s | TaapCraft" }, description: "TaapCraft clickable prototype" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
