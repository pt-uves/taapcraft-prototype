"use client";
import { Menu, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useMounted } from "@/lib/store";
import { Bot, Logo, Toasts, cx } from "./ui";

export type Nav = { href: string; t: string; icon: LucideIcon; n?: number };
export function Shell({ nav, dark, label, top, side, children }: { nav: Nav[]; dark?: boolean; label: string; top: ReactNode; side: ReactNode; children: ReactNode }) {
  const path = usePathname(), [open, setOpen] = useState(false);
  return <div className="min-h-dvh lg:pl-[264px]">
    {open && <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-night/50 lg:hidden" />}
    <aside className={cx("fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col gap-5 overflow-y-auto p-4 transition-transform lg:translate-x-0", dark ? "night-grad text-white" : "border-r border-line bg-white", !open && "-translate-x-full")}>
      <div className="flex items-center gap-2 px-2 pt-2"><Bot size={38} /><div><Logo dark={dark} className="block text-[22px] leading-6" /><span className={cx("text-xs font-semibold", dark ? "text-[#c7d2fe]" : "text-sub")}>{label}</span></div></div>
      <nav className="flex-1 space-y-1">{nav.map((n) => { const on = path === n.href; return <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className={cx("flex h-11 items-center gap-3 rounded-2xl px-3.5 text-[15px]", on ? "aqua-grad font-extrabold text-ink" : dark ? "font-semibold text-[#d5ddff] hover:bg-white/10" : "font-semibold text-[#343b60] hover:bg-lilac")}><n.icon size={19} aria-hidden /><span className="flex-1">{n.t}</span>{!!n.n && <span className={cx("rounded-full px-2 py-0.5 text-xs font-bold", on ? "bg-ink text-white" : "bg-grape text-white")}>{n.n}</span>}</Link>; })}</nav>{side}</aside>
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-paper/90 px-5 backdrop-blur lg:px-8"><button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="grid size-10 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-line lg:hidden"><Menu size={20} /></button>{top}</header>
    <main className="mx-auto max-w-[1400px] p-5 lg:p-8">{children}</main><Toasts /></div>;
}
/** Brochure hero: London skyline melting into the page, robot on the right. */
export const Hero = ({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) => <section className="relative overflow-hidden rounded-[28px] bg-[url('/img/skyline.jpg')] bg-cover bg-[center_70%]"><div className="flex min-h-[190px] items-center justify-between gap-6 bg-[linear-gradient(95deg,#071a5c_8%,rgb(30_47_176/.88)_45%,rgb(147_51_234/.25)_85%)] p-7 text-white"><div className="relative z-10 max-w-xl"><h1 className="text-[32px] font-extrabold leading-10">{title}</h1><p className="mt-1.5 text-[16px] text-[#e2e8ff]">{sub}</p><div className="mt-4 flex flex-wrap gap-2">{children}</div></div><div className="-mb-12 hidden md:block"><Bot size={150} full /></div></div></section>;
export function Gate({ children }: { children: () => ReactNode }) { return useMounted() ? <>{children()}</> : <div className="grid min-h-dvh place-items-center"><Bot size={72} /></div>; }
