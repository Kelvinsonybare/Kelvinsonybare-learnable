import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ServiceWorker } from "@/components/ServiceWorker";
import "@fontsource/noto-color-emoji"; // one consistent picture style on every device
import "@/styles/globals.css";

const nunito = localFont({
  src: [
    { path: "../../node_modules/@fontsource/nunito/files/nunito-latin-700-normal.woff2", weight: "700" },
    { path: "../../node_modules/@fontsource/nunito/files/nunito-latin-800-normal.woff2", weight: "800" },
    { path: "../../node_modules/@fontsource/nunito/files/nunito-latin-900-normal.woff2", weight: "900" },
  ],
  variable: "--font-nunito",
  display: "swap",
});
const lexend = localFont({
  src: [
    { path: "../../node_modules/@fontsource/lexend/files/lexend-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/lexend/files/lexend-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/lexend/files/lexend-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "LearnAble — learn at your own pace", template: "%s · LearnAble" },
  description:
    "Friendly, accessible learning activities for nursery and primary school children: letters, numbers, memory and everyday words, with audio instructions and no pressure.",
  applicationName: "LearnAble",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon.svg", apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#F28C28", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${nunito.variable} ${lexend.variable}`}>
      <body className="min-h-dvh">
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
