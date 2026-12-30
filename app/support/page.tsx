import type { Metadata } from "next";
import { StandardPage } from "@/components/sections/StandardPage";

export const metadata: Metadata = { title: "Help / Support" };
export default function Page() { return <StandardPage slug="support" />; }
