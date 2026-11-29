import "./globals.css";
import { Encode_Sans, Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "./_Component/Navbar/page";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const Encode_SansFont = Encode_Sans({
  subsets: ["latin"],
  weight: ["100", "400", "800"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={Encode_SansFont.className}>
      <Navbar />
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}