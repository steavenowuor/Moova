import type { Metadata } from "next";
import { StandardPage } from "@/components/sections/StandardPage";

export const metadata: Metadata = { title: "Terms & Conditions" };
export default function Page() { return <StandardPage slug="terms" />; }
