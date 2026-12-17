import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode, useId } from "react";
import { Image, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle, type ViewStyle, type ImageStyle, type TextInputProps } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Defs, Ellipse, G as SG, LinearGradient as SvgGrad, Path, Rect, Stop, Text as SvgText } from "react-native-svg";
import { images } from "./images";
import { getState, price, subscribe, toggleIn, totals, addToBasket, type State } from "@shared/core.ts";
import { safeHref } from "@shared/href.ts";
import type { Listing } from "@shared/data.ts";

export const C = {
  ink: "#0b1033", navy: "#081a4b", sub: "#565e7c", line: "#e3e7f5", bg: "#f7f8ff", card: "#ffffff", lilac: "#eef0ff",
  aqua: "#19dfdc", mint: "#8ff7ee", teal: "#067a86", blue: "#0b8fe8", link: "#0877c9", purple: "#7c2df0", violet: "#f1e8ff",
  green: "#0b7a3e", greenBg: "#dcfbe6", red: "#d11a3a", redBg: "#ffe4ea", amber: "#a34a00", amberBg: "#fff0dc", blueBg: "#e0edff",
};
export const G = {
  hero: ["#081a5c", "#1e2fb0", "#9333ea"] as const, cta: ["#0a9a9f", "#067a86"] as const, blue: ["#0a8fd8", "#3f45ee", "#8b21d4"] as const, purple: ["#6d28d9", "#a21caf"] as const,
  night: ["#071236", "#0b1c55", "#1a1060"] as const, aqua: ["#8ff7ee", "#4fe9e6"] as const, soft: ["#eaf6ff", "#f5ecff"] as const, mind: ["#e9d5ff", "#fbe7f3", "#ffffff"] as const,
};
export const useStore = <T,>(f: (s: State) => T): T => f(useSyncExternalStore(subscribe, getState, getState));
export const go = (href: string) => router.push(safeHref(href) as never);
export const back = () => (router.canGoBack() ? router.back() : router.replace("/" as never));

type W = 500 | 600 | 700 | 800;
const font = (w: W) => ({ 500: "Figtree_500Medium", 600: "Figtree_600SemiBold", 700: "Figtree_700Bold", 800: "Figtree_800ExtraBold" })[w];
export function T({ s = 14, w = 500, c = C.ink, lines, center, style, children }: { s?: number; w?: W; c?: string; lines?: number; center?: boolean; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  return <Text numberOfLines={lines} style={[{ fontSize: s, lineHeight: Math.round(s * 1.32), fontFamily: font(w), color: c, letterSpacing: s >= 20 ? -0.4 : 0 }, center && { textAlign: "center" }, style]}>{children}</Text>;
}
export const Icon = ({ n, s = 20, c = C.ink }: { n: string; s?: number; c?: string }) => <Ionicons name={n as never} size={s} color={c} />;
export const Img = ({ n, style, label }: { n: string; style?: StyleProp<ImageStyle>; label?: string }) => <Image source={images[n] as never} resizeMode="cover" accessibilityLabel={label} style={[{ backgroundColor: C.lilac }, style]} />;
export const Row = ({ g = 8, style, children, wrap }: { g?: number; style?: StyleProp<ViewStyle>; children?: ReactNode; wrap?: boolean }) => <View style={[{ flexDirection: "row", alignItems: "center", gap: g }, wrap && { flexWrap: "wrap" }, style]}>{children}</View>;
export const Tap = ({ on, style, children, label, disabled }: { on?: () => void; style?: StyleProp<ViewStyle>; children?: ReactNode; label?: string; disabled?: boolean }) =>
  <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={on} style={({ pressed }) => [style, pressed && { opacity: 0.75, transform: [{ scale: 0.985 }] }]}>{children}</Pressable>;
export const Card = ({ style, children, on, p = 12 }: { style?: StyleProp<ViewStyle>; children?: ReactNode; on?: () => void; p?: number }) => on ? <Tap on={on} style={[st.card, { padding: p }, style]}>{children}</Tap> : <View style={[st.card, { padding: p }, style]}>{children}</View>;
export const Grad = ({ c, style, children, h = true }: { c: readonly [string, string, ...string[]]; style?: StyleProp<ViewStyle>; children?: ReactNode; h?: boolean }) => <LinearGradient colors={c} start={{ x: 0, y: 0 }} end={h ? { x: 1, y: 0.6 } : { x: 0, y: 1 }} style={style}>{children}</LinearGradient>;

export function Btn({ t, on, kind = "cta", icon, style, disabled, small }: { t: string; on?: () => void; kind?: "cta" | "blue" | "purple" | "ghost" | "danger" | "white"; icon?: string; style?: StyleProp<ViewStyle>; disabled?: boolean; small?: boolean }) {
  const solid = kind === "cta" || kind === "purple" || kind === "blue", col = solid ? "#fff" : kind === "danger" ? C.red : C.ink;
  const inner = <Row g={7} style={{ justifyContent: "center", height: small ? 38 : 50, paddingHorizontal: small ? 14 : 18 }}>{icon && <Icon n={icon} s={small ? 16 : 19} c={col} />}<T s={small ? 13.5 : 16} w={700} c={col} lines={1}>{t}</T></Row>;
  return <Tap on={on} disabled={disabled} label={t} style={[{ borderRadius: 25, overflow: "hidden", opacity: disabled ? 0.45 : 1 }, !solid && { backgroundColor: kind === "danger" ? C.redBg : kind === "white" ? "#fff" : C.lilac }, style]}>{solid ? <Grad c={kind === "cta" ? G.cta : kind === "blue" ? G.blue : G.purple}>{inner}</Grad> : inner}</Tap>;
}
export const tones = { green: [C.green, C.greenBg], red: [C.red, C.redBg], amber: [C.amber, C.amberBg], blue: ["#0b57c9", C.blueBg], purple: ["#6420c9", C.violet], grey: [C.sub, C.lilac] } as const;
export const statusTone = (s: string): keyof typeof tones => /complete|confirmed|verified|live|released|accepted|paid/i.test(s) ? "green" : /cancel|reject|suspend|removed/i.test(s) ? "red" : /refund|pending|new|placed/i.test(s) ? "amber" : /dispatch|sent|progress/i.test(s) ? "blue" : "grey";
export const Badge = ({ t, tone, icon }: { t: string; tone?: keyof typeof tones; icon?: string }) => { const [c, b] = tones[tone ?? statusTone(t)]; return <Row g={4} style={{ backgroundColor: b, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 4, alignSelf: "flex-start" }}>{icon && <Icon n={icon} s={12} c={c} />}<T s={11.5} w={700} c={c} lines={1}>{t}</T></Row>; };
export function Pills({ items, val, on, style, fit }: { fit?: boolean; items: readonly string[]; val: string; on: (s: string) => void; style?: StyleProp<ViewStyle> }) {
  if (fit) return <Row g={0} style={{ backgroundColor: "#fff", borderRadius: 24, borderWidth: 1, borderColor: C.line, padding: 3 }}>{items.map((i) => <Tap key={i} on={() => on(i)} label={i} style={{ flexGrow: 1, borderRadius: 21, overflow: "hidden" }}><Grad c={i === val ? G.aqua : ["#fff", "#fff"]} style={{ height: 40, paddingHorizontal: 8, alignItems: "center", justifyContent: "center" }}><T s={13.5} w={i === val ? 800 : 600}>{i}</T></Grad></Tap>)}</Row>;
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[{ flexGrow: 0, marginHorizontal: -16 }, style]} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
    {items.map((i) => <Tap key={i} on={() => on(i)} label={i} style={{ borderRadius: 22, overflow: "hidden", minHeight: 38 }}>{val === i ? <Grad c={G.aqua} style={st.pill}><T s={13.5} w={700}>{i}</T></Grad> : <View style={[st.pill, { backgroundColor: C.lilac }]}><T s={13.5} w={600} c="#2b3358">{i}</T></View>}</Tap>)}
  </ScrollView>;
}
export const Section = ({ t, more, on, children, style }: { t: string; more?: string; on?: () => void; children?: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[{ gap: 10 }, style]}><Row style={{ justifyContent: "space-between" }}><T s={19} w={800}>{t}</T>{on && <Tap on={on} label={`${more ?? "View all"}: ${t}`} style={{ paddingVertical: 4 }}><Row g={4}><T s={14} w={700} c={C.link}>{more ?? "View all"}</T><Icon n="arrow-forward" s={15} c={C.link} /></Row></Tap>}</Row>{children}</View>;
export const Field = ({ label, hint, style, ...p }: TextInputProps & { label?: string; hint?: string }) => <View style={[{ gap: 6 }, style as ViewStyle]}>{label && <T s={13.5} w={700}>{label}</T>}<TextInput accessibilityLabel={label ?? p.placeholder} placeholderTextColor="#737b98" {...p} style={[st.input, p.multiline && { height: 96, paddingTop: 12, textAlignVertical: "top" }]} />{hint && <T s={12} c={C.sub}>{hint}</T>}</View>;
export const Toggle = ({ v, on, label }: { v: boolean; on: () => void; label: string }) => <Pressable accessibilityRole="switch" accessibilityState={{ checked: v }} accessibilityLabel={label} onPress={on} style={{ width: 50, height: 30, borderRadius: 16, backgroundColor: v ? C.teal : "#cdd3e6", padding: 3 }}><View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: "#fff", marginLeft: v ? 20 : 0 }} /></Pressable>;
export const Empty = ({ icon, t, sub, cta, on }: { icon: string; t: string; sub: string; cta?: string; on?: () => void }) => <View style={{ alignItems: "center", gap: 8, paddingVertical: 44, paddingHorizontal: 24 }}><View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: C.violet, alignItems: "center", justifyContent: "center" }}><Icon n={icon} s={30} c={C.purple} /></View><T s={18} w={800} center>{t}</T><T c={C.sub} center>{sub}</T>{cta && <Btn t={cta} on={on} small style={{ marginTop: 8 }} />}</View>;
export const Stars = ({ r, n }: { r: number; n?: number }) => <Row g={3}><Icon n="star" s={13} c="#e69500" /><T s={12.5} w={700}>{r.toFixed(1)}</T>{n !== undefined && <T s={12.5} c={C.sub}>({n})</T>}</Row>;
export const Line = () => <View style={{ height: 1, backgroundColor: C.line }} />;
export const Avatar = ({ n, s = 40, ring }: { n: string; s?: number; ring?: boolean }) => <View style={{ width: s, height: s, borderRadius: s / 2, borderWidth: ring ? 2 : 0, borderColor: C.aqua, overflow: "hidden" }}><Img n={n} style={{ width: "100%", height: "100%" }} /></View>;
export const Menu = ({ icon, t, sub, on, tint = C.teal, right }: { icon: string; t: string; sub?: string; on?: () => void; tint?: string; right?: ReactNode }) => {
  const body = <Row g={12} style={{ paddingVertical: 10, minHeight: 56 }}><View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: tint + "1c", alignItems: "center", justifyContent: "center" }}><Icon n={icon} s={21} c={tint} /></View><View style={{ flex: 1 }}><T s={15.5} w={700}>{t}</T>{sub && <T s={12.5} c={C.sub}>{sub}</T>}</View>{right ?? (on && <Icon n="chevron-forward" s={19} />)}</Row>;
  return on ? <Tap on={on} label={t}>{body}</Tap> : body;
};

// ---------- toast ----------
let toastFn: (t: string) => void = () => {};
export const toast = (t: string) => toastFn(t);
export function ToastHost() {
  const [t, set] = useState(""); const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => { toastFn = (x) => { set(x); clearTimeout(timer.current); timer.current = setTimeout(() => set(""), 2400); }; return () => clearTimeout(timer.current); }, []);
  return t ? <View pointerEvents="none" style={{ position: "absolute", left: 20, right: 20, bottom: 112, alignItems: "center" }}><View accessibilityLiveRegion="polite" style={{ backgroundColor: C.navy, borderRadius: 24, paddingHorizontal: 18, paddingVertical: 12, boxShadow: "0 8px 24px rgba(8,26,75,.35)" }}><Row><Icon n="checkmark-circle" s={18} c={C.aqua} /><T w={700} c="#fff">{t}</T></Row></View></View> : null;
}
export const Sheet = ({ open, close, title, children }: { open: boolean; close: () => void; title: string; children?: ReactNode }) => <Modal visible={open} transparent animationType="slide" onRequestClose={close}><View style={{ flex: 1, justifyContent: "flex-end", alignItems: "center" }}><Pressable accessibilityLabel="Close" onPress={close} style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(8,16,51,.5)" }]} /><View style={{ width: "100%", maxWidth: 460, maxHeight: "88%", backgroundColor: "#fff", borderTopLeftRadius: 28, borderTopRightRadius: 28 }}><Row style={{ justifyContent: "space-between", padding: 18, paddingBottom: 8 }}><T s={19} w={800} style={{ flex: 1 }}>{title}</T><IconBtn n="close" label="Close" on={close} /></Row><ScrollView contentContainerStyle={{ padding: 18, paddingTop: 6, paddingBottom: 34, gap: 14 }} keyboardShouldPersistTaps="handled">{children}</ScrollView></View></View></Modal>;
export const IconBtn = ({ n, on, label, c = C.ink, badge, s = 23 }: { n: string; on?: () => void; label: string; c?: string; badge?: number; s?: number }) => <Tap on={on} label={label} style={{ width: 38, height: 40, alignItems: "center", justifyContent: "center" }}><Icon n={n} s={s} c={c} />{!!badge && <View style={{ position: "absolute", top: 2, right: 0, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: "#e11d2e", alignItems: "center", justifyContent: "center", paddingHorizontal: 4 }}><T s={10.5} w={800} c="#fff">{badge}</T></View>}</Tap>;

// ---------- brand ----------
export const Logo = ({ s = 25, dark }: { s?: number; dark?: boolean }) => <Text accessibilityLabel="TaapCraft" style={{ fontFamily: font(800), fontSize: s, letterSpacing: -0.9, color: dark ? "#fff" : C.ink }}>Taap<Text style={{ color: dark ? C.aqua : C.blue }}>Craft</Text></Text>;
export function Bot({ s = 40, full }: { s?: number; full?: boolean }) {
  const id = useId().replace(/\W/g, ""); // screens stay mounted under the stack, so gradient ids must be unique
  return <Svg width={s} height={full ? s * 1.15 : s * 0.82} viewBox={full ? "0 0 120 138" : "6 4 108 88"}>
    <Defs><SvgGrad id={`s${id}`} x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#f3fbff" /><Stop offset=".55" stopColor="#8fdcff" /><Stop offset="1" stopColor="#3a6ff0" /></SvgGrad><SvgGrad id={`f${id}`} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor="#15307f" /><Stop offset="1" stopColor="#050b2c" /></SvgGrad></Defs>
    {full && <SG><Path d="M36 96 Q60 84 84 96 L90 138 H30 Z" fill={`url(#s${id})`} /><Rect x="48" y="104" width="24" height="22" rx="7" fill="#0a1c5c" /><SvgText x="60" y="121" fontSize="16" fontWeight="bold" fill="#4ff5f0" textAnchor="middle">T</SvgText><Path d="M86 106 Q104 100 104 82" stroke="#8fdcff" strokeWidth="10" strokeLinecap="round" fill="none" /><Circle cx="104" cy="76" r="9" fill="#e6f8ff" /><Path d="M34 106 Q22 116 26 130" stroke="#8fdcff" strokeWidth="10" strokeLinecap="round" fill="none" /></SG>}
    <Ellipse cx="13" cy="50" rx="7" ry="14" fill="#1fd6f2" /><Ellipse cx="107" cy="50" rx="7" ry="14" fill="#1fd6f2" />
    <Rect x="14" y="8" width="92" height="80" rx="38" fill={`url(#s${id})`} /><Rect x="23" y="22" width="74" height="54" rx="26" fill={`url(#f${id})`} stroke="#2fe9f5" strokeWidth="1.5" />
    <Path d="M36 50 Q43 40 50 50" stroke="#4ff5f0" strokeWidth="5" strokeLinecap="round" fill="none" /><Path d="M70 50 Q77 40 84 50" stroke="#4ff5f0" strokeWidth="5" strokeLinecap="round" fill="none" /><Path d="M52 60 Q60 68 68 60" stroke="#4ff5f0" strokeWidth="4" strokeLinecap="round" fill="none" />
  </Svg>;
}
/** The glowing AskTaapi bar from the client's home screen. */
export function AskBar({ ph = "Ask, plan or book anything...", mic }: { ph?: string; mic?: boolean }) {
  const [q, set] = useState(""); const send = () => { go(`/chat-ai?q=${q.trim() ? encodeURIComponent(q.trim()) : ""}`); set(""); };
  const input = <View style={{ flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 24, height: mic ? 48 : 42, paddingLeft: 12, paddingRight: mic ? 6 : 4 }}>
      {mic && <Icon n="sparkles-outline" s={20} c={C.teal} />}
      <TextInput accessibilityLabel="Ask Taapi" value={q} onChangeText={set} onSubmitEditing={send} placeholder={ph} placeholderTextColor="#565e7c" returnKeyType="send" style={{ flex: 1, minWidth: 0, fontFamily: font(500), fontSize: mic ? 15 : 13, color: C.ink, height: 40, marginLeft: mic ? 8 : 0, outlineStyle: "none" } as never} />
      {mic && <IconBtn n="mic-outline" s={22} label="Speak to Taapi" on={() => go("/chat-ai?voice=1")} />}
      <Tap on={send} label="Send to Taapi"><Grad c={G.cta} style={{ width: mic ? 44 : 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" }}><Icon n="send" s={15} c="#fff" /></Grad></Tap>
    </View>;
  if (mic) return <Row>{input}</Row>;
  return <Grad c={["#20e3e8", "#3b6ef5", "#b04bff"]} style={{ borderRadius: 30, padding: 2, boxShadow: "0 8px 22px rgba(70,90,240,.35)" }}><Grad c={["#0a1a55", "#0c2a73"]} style={{ borderRadius: 28, padding: 6, flexDirection: "row", alignItems: "center", gap: 6 }}>
    <View style={{ marginLeft: 4 }}><Bot s={40} /></View><T s={13.5} w={700} c="#fff">AskTaapi</T>{input}
  </Grad></Grad>;
}

// ---------- screen shell ----------
export const web = Platform.OS === "web";
/** True inside the drawn phone on a wide screen. The 1024 matches useNarrow() in web/app/stage.tsx. */
const inFrame = () => { try { return web && window.top!.innerWidth >= 1024; } catch { return true; } };
const framed = inFrame();
export function useTop() { const i = useSafeAreaInsets(); return framed ? 50 : web ? Math.max(12, i.top) : i.top; }
/** The drawn phone needs a drawn status bar. Real phones show their own. */
export const FakeStatus = ({ dark }: { dark?: boolean }) => framed ? <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, zIndex: 30 }}><Row style={{ justifyContent: "space-between", paddingHorizontal: 30, paddingTop: 15 }}><T s={15.5} w={700} c={dark ? "#fff" : C.ink}>9:41</T><Row g={5}><Icon n="cellular" s={16} c={dark ? "#fff" : C.ink} /><Icon n="wifi" s={17} c={dark ? "#fff" : C.ink} /><Icon n="battery-full" s={22} c={dark ? "#fff" : C.ink} /></Row></Row></View> : null;
export const Header = ({ dark, left, avatar = true }: { dark?: boolean; left?: ReactNode; avatar?: boolean }) => {
  const s = useStore((x) => x), c = dark ? "#fff" : C.ink, unread = s.notes.filter((n) => !n.read && n.to === (s.business ? "vendor" : "customer")).length, count = totals(s.basket).count;
  return <Row g={0} style={{ height: 46, paddingLeft: 16, paddingRight: 14, justifyContent: "space-between" }}>{left ?? <Logo dark={dark} />}<Row g={1}><IconBtn n="search" label="Search" c={c} on={() => go("/search")} /><IconBtn n="notifications-outline" label={`Notifications, ${unread} unread`} c={c} badge={unread} on={() => go("/notifications")} />{!s.business && <IconBtn n="basket-outline" label={`Basket, ${count} items`} c={c} badge={count} on={() => go("/basket")} />}{avatar && <Tap on={() => go("/profile")} label="Your profile" style={{ marginLeft: 5 }}><Avatar n="jack" s={36} ring /></Tap>}</Row></Row>;
};
const consumerTabs = [["home", "Home", "/"], ["people", "Social", "/social"], ["ask", "AskTaapi", "/ask"], ["calendar", "My Life", "/life"], ["person", "Profile", "/profile"]];
const bizTabs = [["grid", "Dashboard", "/biz"], ["cube", "Orders", "/biz-orders"], ["calendar", "Bookings", "/biz-bookings"], ["pricetags", "Listings", "/myshop"], ["person", "Profile", "/profile"]];
export function TabBar({ tab, dark }: { tab?: string; dark?: boolean }) {
  const biz = useStore((s) => s.business), i = useSafeAreaInsets();
  return <View style={{ backgroundColor: dark ? "#071236" : "#fff", borderTopLeftRadius: 24, borderTopRightRadius: 24, borderTopWidth: dark ? 1 : 0, borderColor: "#2746a8", boxShadow: "0 -6px 22px rgba(30,40,110,.10)", paddingBottom: framed ? 20 : Math.max(10, i.bottom) }}>
    <Row g={2} style={{ paddingHorizontal: 8, paddingTop: 7, justifyContent: "space-between" }}>{(biz ? bizTabs : consumerTabs).map(([ic, t, h]) => { const on = tab === t, c = dark && !on ? "#fff" : C.ink; return <Pressable key={t} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={t} onPress={() => router.navigate(h as never)} style={{ flex: 1, alignItems: "center", justifyContent: "flex-end", height: 56, borderRadius: 18, paddingBottom: 6, backgroundColor: on ? C.mint : "transparent" }}>{ic === "ask" ? <View style={{ marginTop: -4 }}><Bot s={38} /></View> : <Icon n={on ? ic : `${ic}-outline`} s={23} c={c} />}<T s={11.5} w={on || ic === "ask" ? 800 : 600} c={c} lines={1}>{t}</T></Pressable>; })}</Row>
    {framed && <View style={{ position: "absolute", bottom: 7, alignSelf: "center", width: 128, height: 5, borderRadius: 3, backgroundColor: dark ? "#fff" : C.ink }} />}
  </View>;
}
type ScreenProps = { tab?: string; title?: string; sub?: string; children?: ReactNode; dark?: boolean; noBar?: boolean; footer?: ReactNode; head?: ReactNode; skyline?: boolean; right?: ReactNode; pad?: number; gap?: number; bg?: readonly [string, string, ...string[]]; plain?: boolean; photo?: boolean };
/** Standard screen: logo header (tab screens) or back header (inner screens), scrolling body, bottom bar. */
export function Screen({ tab, title, sub, children, dark, noBar, footer, head, skyline, right, pad = 16, gap = 18, bg, plain, photo }: ScreenProps) {
  const top = useTop();
  return <View style={{ flex: 1, backgroundColor: dark ? "#071236" : C.bg }}>
    {(bg || !dark) && <Grad h={false} c={bg ?? ["#e9f1ff", "#f6f3ff", C.bg]} style={StyleSheet.absoluteFill} />}
    <FakeStatus dark={dark || photo} />
    {!plain && title && !skyline && <View style={{ paddingTop: top }}><Row g={4} style={{ paddingHorizontal: 8, minHeight: 50 }}><IconBtn n="chevron-back" label="Back" on={back} c={dark ? "#fff" : C.ink} s={26} /><View style={{ flex: 1 }}><T s={20} w={800} lines={1} c={dark ? "#fff" : C.ink}>{title}</T>{sub && <T s={12.5} lines={1} c={dark ? "#c7d2fe" : C.sub}>{sub}</T>}</View><Row g={2} style={{ paddingRight: 8 }}>{right}</Row></Row></View>}
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 28, flexGrow: 1 }}>
      {skyline && <Skyline title={title!} sub={sub} />}
      {head}
      <View style={{ paddingHorizontal: pad, gap, paddingTop: head || skyline ? 14 : 8 }}>{children}</View>
    </ScrollView>
    {footer && <View style={{ padding: 14, paddingBottom: noBar ? 28 : 14, backgroundColor: "#fff", borderTopWidth: 1, borderColor: C.line }}>{footer}</View>}
    {!noBar && <TabBar tab={tab} dark={dark} />}
  </View>;
}
export function Skyline({ title, sub, h = 214, left }: { title?: string; sub?: string; h?: number; left?: ReactNode }) {
  const top = useTop();
  return <View style={{ height: h + (web ? top - 50 : 10), overflow: "hidden" }}><Img n="skyline" style={{ position: "absolute", left: 0, right: 0, bottom: web ? 8 : 0, width: "100%", height: 124 }} />
    <LinearGradient colors={["#e9f1ff", "#edeeff", "#f0e6ff77", "#f0e6ff00"]} locations={[0, 0.5, 0.68, 0.86]} style={StyleSheet.absoluteFill} />
    <View style={{ paddingTop: top - 4 }}><Header left={left} /><View style={{ paddingHorizontal: 16, marginTop: -2 }}>{title && <T s={23} w={800}>{title}</T>}{sub && <T s={14} c="#262d55">{sub}</T>}</View></View></View>;
}

// ---------- commerce ----------
export const srcLabel = (l: Pick<Listing, "source" | "seller">) => l.source === "native" ? l.seller : l.seller;
export const ListingPrice = ({ l, s = 15 }: { l: Listing; s?: number }) => <Row g={5}><T s={s} w={800}>{l.quote ? "From " : ""}{l.v === "jobs" ? `£${l.price}k` : price(l.price)}</T>{l.was && <T s={s - 3} c={C.sub} style={{ textDecorationLine: "line-through" }}>{price(l.was)}</T>}{l.unit && l.v !== "jobs" && <T s={s - 3.5} c={C.sub} lines={1}>/ {l.unit}</T>}</Row>;
export const Save = ({ id, light }: { id: string; light?: boolean }) => { const on = useStore((s) => s.saved.includes(id)); return <Tap on={() => { toggleIn("saved", id); toast(on ? "Removed from saved" : "Saved"); }} label={on ? "Remove from saved" : "Save"} style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: light ? "transparent" : "rgba(255,255,255,.94)", alignItems: "center", justifyContent: "center" }}><Icon n={on ? "bookmark" : "bookmark-outline"} s={17} c={on ? C.purple : C.ink} /></Tap>; };
export const toggleFollow = (id: string) => toggleIn("following", id);
export const quickAdd = (l: Listing) => { if (l.kind === "product" && (l.options?.length ?? 0) < 2 && l.stock !== 0) { addToBasket(l.id); toast("Added to basket"); } else go(`/listing/${l.id}`); };
export const Tile = ({ l, w = "48%" }: { l: Listing; w?: ViewStyle["width"] }) => <Card p={0} on={() => go(`/listing/${l.id}`)} style={{ width: w, overflow: "hidden" }}><Img n={l.img} style={{ width: "100%", height: 128 }} /><View style={{ position: "absolute", top: 7, right: 7 }}><Save id={l.id} /></View>{l.was && <View style={{ position: "absolute", top: 9, left: 9 }}><Badge t={`Save ${Math.round((1 - l.price / l.was) * 100)}%`} tone="purple" /></View>}<View style={{ padding: 10, gap: 3 }}><T w={700} lines={1}>{l.title}</T><T s={12} c={C.sub} lines={1}>{l.seller}</T><Row style={{ justifyContent: "space-between", marginTop: 2 }}><View style={{ flex: 1 }}><ListingPrice l={l} /></View>{l.kind === "product" && <Tap on={() => quickAdd(l)} label={`Add ${l.title} to basket`} style={{ width: 34, height: 34, borderRadius: 12, backgroundColor: "#dffaf8", alignItems: "center", justifyContent: "center" }}><Icon n="basket" s={17} c={C.teal} /></Tap>}</Row></View></Card>;
export const LRow = ({ l, right }: { l: Listing; right?: ReactNode }) => <Card p={9} on={() => go(`/listing/${l.id}`)}><Row g={12}><Img n={l.img} style={{ width: 92, height: 84, borderRadius: 14 }} /><View style={{ flex: 1, gap: 3 }}><T s={15} w={700} lines={1}>{l.title}</T><T s={12.5} c={C.sub} lines={1}>{l.sub}</T><Row g={8}>{l.v !== "jobs" && <Stars r={l.rating} n={l.reviews} />}{l.loc && <T s={12} c={C.sub} lines={1} style={{ flex: 1 }}>{l.loc}</T>}</Row><ListingPrice l={l} /></View>{right ?? <Icon n="chevron-forward" s={18} />}</Row></Card>;
export const Grid = ({ ls }: { ls: Listing[] }) => <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 }}>{ls.map((l) => <Tile key={l.id} l={l} />)}</View>;
export const HScroll = ({ children, gap = 12 }: { children?: ReactNode; gap?: number }) => <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -16, flexGrow: 0 }} contentContainerStyle={{ gap, paddingHorizontal: 16, paddingVertical: 2 }}>{children}</ScrollView>;
export const Qty = ({ q, on, max = 99 }: { q: number; on: (n: number) => void; max?: number }) => <Row g={0} style={{ backgroundColor: C.lilac, borderRadius: 20 }}><IconBtn n="remove" s={18} label="One fewer" on={() => on(q - 1)} /><T w={800} style={{ minWidth: 20, textAlign: "center" }}>{q}</T><IconBtn n="add" s={18} label="One more" c={q >= max ? "#a9b0c8" : C.ink} on={() => q < max && on(q + 1)} /></Row>;
export const Held = ({ t }: { t?: string }) => <Row g={10} style={{ backgroundColor: "#e2fbf7", borderRadius: 16, padding: 12 }}><Icon n="shield-checkmark" s={22} c={C.teal} /><T s={13} w={600} c="#0a4a52" style={{ flex: 1 }}>{t ?? "Your payment is held safely by Ryft and only released when your order is delivered or confirmed."}</T></Row>;

export const st = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 20, borderWidth: 1, borderColor: C.line, boxShadow: "0 4px 14px rgba(40,50,120,.07)" },
  pill: { minHeight: 38, paddingHorizontal: 16, alignItems: "center", justifyContent: "center", borderRadius: 22 },
  input: { backgroundColor: "#fff", borderWidth: 1, borderColor: "#cfd5ea", borderRadius: 15, height: 50, paddingHorizontal: 14, fontFamily: "Figtree_500Medium", fontSize: 15, color: C.ink },
});
