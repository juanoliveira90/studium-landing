import type { Metadata } from "next";
import { Cormorant_Garamond, Commissioner  } from "next/font/google";
import "./globals.css";

const commissioner  = Commissioner ({
  weight: "400",
  style: "normal",
  subsets: ['latin'],
  variable: '--font-commissioner'
})
const cormorant = Cormorant_Garamond ({
  subsets: ['latin'],
  variable: '--font-cormorant'
})

export const metadata: Metadata = {
  title: "Studium",
  description: "Organize your study routine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${commissioner.variable} ${cormorant.variable}`}>
      <body className="bg-[#f5eedf] text-[#3d342a]">{children}</body>
    </html>
  );
}
