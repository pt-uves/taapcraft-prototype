import type { Metadata } from "next";
import { AdminShell } from "./shell";
export const metadata: Metadata = { title: "Admin console" };
export default function Layout({ children }: { children: React.ReactNode }) { return <AdminShell>{children}</AdminShell>; }
