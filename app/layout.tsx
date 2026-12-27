import type { Metadata } from "next";
import { Roboto, Roboto_Slab } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { buildMetadata } from "@/lib/seo";
import { getSiteConfig } from "@/lib/content";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const site = getSiteConfig();

export const metadata: Metadata = buildMetadata({
  title: "Summit Church Rainbow City | Sundays 10:30 | Gadsden",
  description:
    "Non-denominational church in Rainbow City, serving Gadsden and Etowah County. Sunday School 9:25, worship 10:30. Kids ministry and online service.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoSlab.variable} h-full`}>
      <body className="min-h-full">
        {children}
        {site.analyticsId && <GoogleAnalytics gaId={site.analyticsId} />}
      </body>
    </html>
  );
}
