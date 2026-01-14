import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Premium PDF Toolkit | Convert, Merge, Split PDFs - Free & Secure",
  description:
    "Transform your PDFs effortlessly with our premium toolkit. Convert PDF to JPG, merge, split, compress PDFs - all client-side for complete privacy and security.",
  keywords: [
    "PDF converter",
    "merge PDF",
    "split PDF",
    "compress PDF",
    "PDF to JPG",
    "PDF tools",
    "free PDF converter",
  ],
  authors: [{ name: "PDFToolkit" }],
  openGraph: {
    title: "Premium PDF Toolkit - Transform Your PDFs Effortlessly",
    description:
      "Professional PDF tools with client-side processing for complete privacy. Convert, merge, split, and compress PDFs for free.",
    type: "website",
    url: "https://pdftoolkit.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium PDF Toolkit - Free & Secure PDF Tools",
    description:
      "Transform your PDFs with our premium toolkit. 100% client-side processing for complete privacy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-inter antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
