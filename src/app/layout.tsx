import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "./providers";
import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — Organize Everything. Achieve More.`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: APP_NAME,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
    { media: "(prefers-color-scheme: light)", color: "#F6F7FB" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased selection:bg-[#7C3AED]/30 selection:text-white">
        <Providers>{children}</Providers>
        <script
          defer
          src="https://home-beacon.vercel.app/home-beacon.js?v=2.2.0"
          data-project-id="14b29ee6-a840-48ae-9470-bb3078bedf15"
          data-supabase-url="https://suaukmetnxjciwmejofj.supabase.co"
          data-publishable-key="sb_publishable_nHxMdQ3LWqSOVOjxZHDWhQ_T8f0uZO-"
        />
      </body>
    </html>
  );
}
