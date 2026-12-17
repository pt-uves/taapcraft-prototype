import type { Metadata } from "next";
import { PhoneOnly } from "../stage";
export const metadata: Metadata = { title: "Mobile app" };
export default function Page() { return <PhoneOnly />; }
