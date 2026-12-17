import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Btn, C, Card, Empty, Field, Row, Screen, Section, T, useStore } from "@/ui";
import { commentPost } from "@shared/core.ts";
import { PostCard } from "../social";
export default function PostPage() { const { id } = useLocalSearchParams<{ id: string }>(), p = useStore((s) => s.posts).find((x) => x.id === id), [t, setT] = useState(""); if (!p || p.status === "Removed") return <Screen title="Post" tab="Social"><Empty icon="image-outline" t="This post is gone" sub="It was removed by its owner or our team." /></Screen>;
  const send = () => { if (t.trim()) { commentPost(p.id, t.trim()); setT(""); } };
  return <Screen title="Post" tab="Social" footer={<Row><Field placeholder="Add a comment" value={t} onChangeText={setT} onSubmitEditing={send} style={{ flex: 1 }} /><Btn small t="Post" disabled={!t.trim()} on={send} /></Row>}><PostCard p={p} full /><Section t="Comments">{p.comments.length ? p.comments.map((c, i) => <Card key={i}><T w={800}>{c.by}</T><T c="#343b60">{c.text}</T></Card>) : <View><T c={C.sub}>Be the first to say something.</T></View>}</Section></Screen>; }
