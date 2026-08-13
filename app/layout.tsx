import type { Metadata } from "next";
import { resolveSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "LOST | Steak · Seafood · Sushi | Eastchester, NY",
  description:
    "Discover LOST, a new destination for steak, seafood and sushi in Eastchester, New York.",
  applicationName: "LOST",
  openGraph: {
    type: "website",
    title: "LOST | Steak · Seafood · Sushi",
    description:
      "Discover LOST, a new destination for steak, seafood and sushi in Eastchester, New York.",
    siteName: "LOST",
    locale: "en_US",
    images: [{ url: "/media/lost-exterior-night.jpg", width: 1672, height: 937, alt: "The illuminated LOST glasshouse in Eastchester" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LOST | Steak · Seafood · Sushi",
    description: "A new dining destination in Eastchester, New York.",
    images: ["/media/lost-exterior-night.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
