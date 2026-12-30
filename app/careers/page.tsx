import type { Metadata } from "next";
import { StandardPage } from "@/components/sections/StandardPage";

export const metadata: Metadata = { title: "Careers" };
export default function Page() { return <StandardPage slug="careers" />; }
