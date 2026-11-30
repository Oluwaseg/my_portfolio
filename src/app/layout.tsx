import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avery Morgan — Independent Designer (Portfolio Demo)",
  description:
    "A framed portfolio concept with sample projects and placeholder contact details.",
};

export const viewport: Viewport = {
  themeColor: "#f5f1ea",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSerifDisplay.variable} h-full font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-hidden bg-frame text-foreground">
        {children}
      </body>
    </html>
  );
}
