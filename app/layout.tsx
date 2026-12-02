import "./globals.css";
import { Encode_Sans, Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "./_Component/Navbar/page";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/Providers";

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
    <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
      <head>
        {/* Set the saved theme before the first paint so the page never flashes white. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}if(localStorage.getItem('textSize')==='large'){document.documentElement.style.fontSize='125%';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={Encode_SansFont.className}>
      <Navbar />
        <Providers>{children}</Providers>
        <footer className="border-t border-black/5 bg-white/60 px-4 py-4 text-center text-xs text-gray-600">
          Need to talk to someone now? Mental health hotline in Egypt: <a href="tel:16328" className="font-semibold text-[#1f3a33] underline">16328</a>. Emergency: <a href="tel:123" className="font-semibold text-[#1f3a33] underline">123</a>.
        </footer>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}