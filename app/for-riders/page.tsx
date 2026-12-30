import type { Metadata } from "next";
import { StandardPage } from "@/components/sections/StandardPage";

export const metadata: Metadata = { title: "For Riders" };
export default function Page() { return <StandardPage slug="for-riders" />; }
