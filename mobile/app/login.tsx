import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Btn, Field, Logo, Screen, T, C, go } from "@/ui";
import { set } from "@shared/core.ts";
export const enter = () => { set({ signedIn: true, business: false }); router.dismissTo("/" as never); };
export default function Login() {
  const [e, setE] = useState("jack@mail.example"), [p, setP] = useState("demo-password"), [sent, setSent] = useState(false);
  return <Screen title="Sign in" noBar><View style={{ alignItems: "center", gap: 6, paddingVertical: 14 }}><Logo s={34} /><T c={C.sub}>Welcome back</T></View><Field label="Email" value={e} onChangeText={setE} autoCapitalize="none" keyboardType="email-address" /><Field label="Password" value={p} onChangeText={setP} secureTextEntry hint="Demo: any password works" /><Btn t="Sign in" disabled={!e.includes("@") || !p} on={enter} /><Btn kind="ghost" t={sent ? "Reset link sent" : "Forgot your password?"} disabled={sent || !e.includes("@")} on={() => setSent(true)} /><Social /><Btn kind="ghost" t="Create an account" on={() => go("/signup")} /></Screen>;
}
export const Social = ({ on = enter }: { on?: () => void }) => <View style={{ gap: 10 }}><T center c={C.sub}>or</T><Btn kind="white" icon="logo-apple" t="Continue with Apple" on={on} /><Btn kind="white" icon="logo-google" t="Continue with Google" on={on} /></View>;
