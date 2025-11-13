import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "बिग बैंग से पहले क्या था? | हिंदी विज्ञान डॉक्यूमेंट्री",
  description:
    "हिंदी में तैयार किया गया 10 मिनट का शैक्षणिक वीडियो जो बिग बैंग से पहले की संभावनाओं, सिद्धांतों और कल्पनाओं को सरल भाषा में समझाता है।",
  openGraph: {
    title: "बिग बैंग से पहले क्या था?",
    description:
      "क्वांटम उतार-चढ़ाव से लेकर मल्टीवर्स तक, जानिए विज्ञान क्या कहता है बिग बैंग से पहले के बारे में।",
    type: "video.other",
    locale: "hi_IN",
    url: "https://agentic-67f8adb6.vercel.app",
  },
  metadataBase: new URL("https://agentic-67f8adb6.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
