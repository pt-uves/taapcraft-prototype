import { Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold, Figtree_800ExtraBold, useFonts } from "@expo-google-fonts/figtree";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Stack } from "expo-router";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ToastHost } from "@/ui";

export default function Layout() {
  const [ok] = useFonts({ Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold, Figtree_800ExtraBold, ...Ionicons.font });
  if (!ok) return null;
  return <SafeAreaProvider><View style={{ flex: 1, alignItems: "center", backgroundColor: "#e8ebfa" }}><View style={{ flex: 1, width: "100%", maxWidth: 460 }}><Stack screenOptions={{ headerShown: false }} /><ToastHost /></View></View></SafeAreaProvider>;
}
