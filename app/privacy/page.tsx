import type { Metadata } from "next";
import { StandardPage } from "@/components/sections/StandardPage";

export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() { return <StandardPage slug="privacy" />; }
