import { View } from "react-native";
import { Bot, Btn, Grad, Img, Logo, Screen, T, go } from "@/ui";
import { router } from "expo-router";
import { set } from "@shared/core.ts";
export default function Welcome() {
  return <Screen plain noBar dark head={<View style={{ height: 400 }}><Img n="skyline" style={{ width: "100%", height: 400, opacity: 0.75 }} /><Grad h={false} c={["rgba(7,18,54,.1)", "#071236"]} style={{ position: "absolute", width: "100%", height: "100%", alignItems: "center", justifyContent: "flex-end", gap: 14 }}><Bot s={150} full /></Grad></View>}>
    <View style={{ alignItems: "center", gap: 10, paddingTop: 10 }}><Logo s={40} dark /><T s={26} w={800} c="#fff" center>Your whole life, in one app</T><T s={16} c="#cbd6ff" center>Shop, book, plan and share. Just ask Taapi.</T></View>
    <View style={{ gap: 12, marginTop: 18 }}><Btn t="Create your account" on={() => go("/signup")} /><Btn kind="white" t="I already have an account" on={() => go("/login")} /><Btn kind="ghost" t="Look around first" on={() => { set({ signedIn: true, business: false }); router.replace("/" as never); }} /></View>
  </Screen>;
}
