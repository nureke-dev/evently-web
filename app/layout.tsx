import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/lib/order";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OrderDrawer from "@/components/OrderDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Evently — Discover events. Grab tickets.",
  description:
    "Find concerts, festivals, talks and more near you — and book your tickets in seconds. A modern events platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <OrderProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <OrderDrawer />
        </OrderProvider>
      </body>
    </html>
  );
}
