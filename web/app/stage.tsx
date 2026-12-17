"use client";
import { ExternalLink, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Bot, Toasts, cx, toast } from "@/components/ui";
import { setVendorId, useMounted } from "@/lib/store";
import { reset } from "@shared/core.ts";

const PW = 390, PH = 844;

const Phone = ({ k, frame }: { k: number; frame: RefObject<HTMLIFrameElement | null> }) => <div className="shrink-0" style={{ width: (PW + 24) * k, height: (PH + 24) * k }}><div className="relative origin-top-left overflow-hidden rounded-[62px] bg-[#05070f] p-3 shadow-[0_0_0_2px_#3b4468,0_30px_80px_rgb(0_0_0/.55)]" style={{ width: PW + 24, height: PH + 24, transform: `scale(${k})` }}><iframe ref={frame} title="TaapCraft mobile app" src="/mobile" className="size-full rounded-[50px] bg-white" /><span className="absolute left-1/2 top-[23px] h-[31px] w-[112px] -translate-x-1/2 rounded-full bg-black" /></div></div>;

/** The phone alone, as tall as the screen, for a full-screen browser tab. */
export function PhoneOnly() {
  const mounted = useMounted(), frame = useRef<HTMLIFrameElement>(null), area = useRef<HTMLDivElement>(null), h = useSize(area, mounted).h;
  if (!mounted) return <div className="night-grad grid h-dvh place-items-center"><Bot size={90} /></div>;
  const restart = () => { reset(); setVendorId("v-bakery"); frame.current?.contentWindow?.location.replace("/mobile"); toast("Demo reset"); };
  return <div ref={area} className="night-grad relative grid h-dvh place-items-center overflow-hidden text-white">{h > 0 && <Phone k={(h - 24) / (PH + 24)} frame={frame} />}<button type="button" onClick={restart} className="absolute right-5 top-5 flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-bold"><RotateCcw size={16} /> Reset demo</button><Toasts /></div>;
}

export function Stage() {
  const mounted = useMounted(), [web, setWeb] = useState("/vendor"), [split, setSplit] = useState(true);
  const phone = useRef<HTMLIFrameElement>(null), desk = useRef<HTMLIFrameElement>(null), area = useRef<HTMLDivElement>(null), pane = useRef<HTMLDivElement>(null), h = useSize(area, mounted).h, p = useSize(pane, mounted);
  const open = (r: RefObject<HTMLIFrameElement | null>, url: string) => r.current?.contentWindow?.location.replace(url);
  const toWeb = (u: string) => { setWeb(u); open(desk, u); setSplit(true); };
  const restart = () => { reset(); setVendorId("v-bakery"); open(phone, "/mobile"); toWeb("/vendor"); toast("Demo reset"); };
  if (!mounted) return <div className="night-grad grid h-dvh place-items-center"><Bot size={90} /></div>;
  const k = Math.min(1, Math.max(0.4, (h - 8) / (PH + 24))), dw = Math.max(1310, p.w), dk = p.w ? p.w / dw : 1;
  return <div className="night-grad flex h-dvh overflow-hidden text-white">
    <main className="flex min-w-0 flex-1 flex-col gap-4 p-5"><div className="flex items-center gap-2"><div className="flex rounded-full bg-white/10 p-1">{[["Phone and web", true], ["Phone only", false]].map(([t, v]) => <button key={t as string} type="button" aria-pressed={split === v} onClick={() => setSplit(v as boolean)} className={cx("h-9 rounded-full px-4 text-sm font-bold", split === v && "bg-white text-ink")}>{t}</button>)}</div>{split && <div className="ml-2 flex gap-2">{[["Vendor portal", "/vendor"], ["Admin console", "/admin"]].map(([t, u]) => <button key={u} type="button" onClick={() => toWeb(u)} className={cx("h-11 rounded-full px-5 text-sm font-bold", web.startsWith(u) ? "aqua-grad text-ink" : "bg-white/10")}>{t}</button>)}</div>}<span className="flex-1" /><button type="button" onClick={restart} className="flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-bold"><RotateCcw size={16} /> Reset demo</button>{split && <a href={web} target="_blank" className="flex h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-bold"><ExternalLink size={16} /> Full screen</a>}</div>
      <div ref={area} className="flex min-h-0 flex-1 items-center justify-center gap-6"><Phone k={k} frame={phone} />
        <div ref={pane} className={cx("h-full min-w-0 flex-1 overflow-hidden rounded-[22px] bg-paper shadow-2xl", !split && "hidden")}><iframe ref={desk} title="TaapCraft web portal" src="/vendor" className="origin-top-left" style={{ width: dw, height: p.h / dk, transform: `scale(${dk})` }} /></div></div></main><Toasts /></div>;
}
function useSize(r: RefObject<HTMLElement | null>, on: boolean) {
  const [s, set] = useState({ w: 0, h: 0 });
  useEffect(() => { const e = r.current; if (!on || !e) return; const o = new ResizeObserver(() => set({ w: e.clientWidth, h: e.clientHeight })); o.observe(e); return () => o.disconnect(); }, [r, on]);
  return s;
}
