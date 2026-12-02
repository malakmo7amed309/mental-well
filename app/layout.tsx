import "./globals.css";
import { Encode_Sans, Geist, Cairo } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "./_Component/Navbar/page";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/Providers";
import { LangProvider } from "@/lib/i18n";
import SiteFooter from "@/components/SiteFooter";
import LanguageGate from "@/components/LanguageGate";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["400", "600", "800"], variable: "--font-arabic" });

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
    <html lang="en" className={cn("font-sans", geist.variable, cairo.variable)} suppressHydrationWarning>
      <head>
        {/* Set the saved theme before the first paint so the page never flashes white. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}if(localStorage.getItem('textSize')==='large'){document.documentElement.style.fontSize='125%';}if(localStorage.getItem('lang')!=='en'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={Encode_SansFont.className}>
      <LangProvider>
        <Navbar />
        <Providers>{children}</Providers>
        <SiteFooter />
        <LanguageGate />
      </LangProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}