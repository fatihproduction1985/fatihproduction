import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/next";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FatihProduction FotoCopy Center & ATK - Solusi Fotocopy & ATK Terlengkap",
  description: "Layanan fotocopy dan ATK terlengkap dengan harga terjangkau. Cepat, murah, dan berkualitas untuk pelajar, mahasiswa, dan kantor.",
  keywords: ["fotocopy", "ATK", "alat tulis kantor", "print", "scan", "jilid skripsi", "laminating", "FatihProduction"],
  authors: [{ name: "FatihProduction FotoCopy Center & ATK" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${poppins.variable} font-sans antialiased bg-white text-foreground`}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
