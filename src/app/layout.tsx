import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Oswald, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/ui/motion-primitives";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-outfit",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#28377F",
};

export const metadata: Metadata = {
  applicationName: "UNN Timbertech",
  title: {
    default: "UNN Timbertech",
    template: "%s | UNN Timbertech",
  },
  description:
    "An ISO 9001:2015 company in Surat, Gujarat, India manufacturing Wuddsam Blockboard, Wuddsam Plywood, and UNN Doors with modern timber engineering technology.",
  openGraph: {
    type: "website",
    siteName: "UNN Timbertech",
    title: "UNN Timbertech",
    description: "UNN Timbertech",
  },
  twitter: {
    card: "summary",
    title: "UNN Timbertech",
    description: "UNN Timbertech",
  },
  keywords: [
    "UNN Timbertech",
    "Wuddsam Plywood",
    "Wuddsam Blockboard",
    "UNN Doors",
    "Surat plywood manufacturer",
    "IS 710 Gurjan marine plywood",
    "IS 303 BWR plywood",
    "flush doors India",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${outfit.variable} ${barlowCondensed.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-charcoal antialiased">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
