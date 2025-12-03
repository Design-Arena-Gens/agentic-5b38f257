import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["300", "400", "500", "600", "700"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "JAX & NINO Adventure - A Pixar-Style Miniature World",
  description: "Follow the exciting adventures of JAX the miniature jeep and NINO the brave little robot through stunning Pixar-style animation",
  keywords: "animation, Pixar, 3D, miniature, adventure, JAX, NINO, robot, jeep",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fredoka.variable} ${nunito.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
