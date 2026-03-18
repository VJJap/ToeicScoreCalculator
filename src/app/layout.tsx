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
  title: "คำนวณคะแนน TOEIC - ระบบประมาณคะแนน ETS Standard พร้อมระดับ CEFR",
  description: "ระบบคำนวณคะแนน TOEIC ออนไลน์ ประเมินคะแนน Listening และ Reading ของคุณเบื้องต้นตามมาตรฐาน ETS พร้อมบอกระดับ CEFR ทันที",
  keywords: ["TOEIC", "คำนวณคะแนน TOEIC", "คะแนน TOEIC", "CEFR", "ETS", "TOEIC Score Calculator"],
  authors: [{ name: "TOEIC Calculator Team" }],
  openGraph: {
    title: "คำนวณคะแนน TOEIC - ระบบประมาณคะแนน ETS Standard",
    description: "ประเมินคะแนน TOEIC Listening & Reading ของคุณอย่างแม่นยำ พร้อมเทียบระดับ CEFR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
