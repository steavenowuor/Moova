import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";

const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");

export const metadata: Metadata = {
  ...(publicSiteUrl ? { metadataBase: new URL(publicSiteUrl) } : {}),
  title: {
    default: "Moova Ride | One App. Every Move.",
    template: "%s | Moova"
  },
  description:
    "Moova Ride is a premium African mobility platform prototype for safer, simpler and smarter everyday movement.",
  openGraph: {
    title: "Moova Ride | One App. Every Move.",
    description: "Mobility, reimagined for Africa.",
    ...(publicSiteUrl ? { url: publicSiteUrl } : {}),
    siteName: "Moova",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Moova Ride | One App. Every Move.",
    description: "Move Africa Forward."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('moova-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}" }} /></head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
