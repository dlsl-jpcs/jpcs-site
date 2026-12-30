import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import SmoothScroll from "@/components/SmoothScroll";
import ChatWidget from "@/components/chat/ChatWidget";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "JPCS DLSL | Junior Philippine Computer Society",
  description:
    "The premier organization for CS, IT, and ACT students at De La Salle Lipa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${spaceMono.variable} font-sans antialiased bg-charcoal text-white overflow-x-hidden`}
      >
        <MotionProvider>
          {children}
          <ChatWidget />
          <SmoothScroll />
        </MotionProvider>
      </body>
    </html>
  );
}
