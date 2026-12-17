import type { Metadata } from "next";
import { VendorShell } from "./shell";
export const metadata: Metadata = { title: "Vendor portal" };
export default function Layout({ children }: { children: React.ReactNode }) { return <VendorShell>{children}</VendorShell>; }
