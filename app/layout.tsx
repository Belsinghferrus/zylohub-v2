import type { Metadata } from "next";
import { Inter, Courier_Prime } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-ui" });
const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-paper",
});

export const metadata: Metadata = {
  title: "zylohub — we bring idea to life",
  description:
    "zylohub builds products, ships software, and deploys ai. products: zylohub app, insta growth labs. ai division: ark11.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${courier.variable}`}>
      <body>{children}</body>
    </html>
  );
}