import type { Metadata, Viewport } from "next";
import {
  Bebas_Neue,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import SmoothScrollController from "@/components/motion/SmoothScrollController";
import CursorSpotlight from "@/components/motion/CursorSpotlight";
import { ThemeProvider } from "@/components/theme-provider";
import { BrandPaletteProvider } from "@/lib/brand-palette";
import { LanguageProvider } from "@/lib/language";
import { cn } from "@/lib/utils";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
  fallback: ["system-ui"],
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-avant",
  display: "swap",
  fallback: ["system-ui"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
  fallback: ["Georgia"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
  fallback: ["system-ui"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace"],
});

export const metadata: Metadata = {
  title: {
    default: "Matrix Web Infotech | Website Development, Custom Software & Digital Marketing",
    template: "%s | Matrix Web Infotech",
  },
  description:
    "Build a stronger digital presence with custom websites, online stores, business software, and digital marketing from Matrix Web Infotech, Udaipur.",
  keywords: [
    "Web Development Agency",
    "Business Software Tools",
    "Digital Marketing & SEO",
    "IT Support & Consulting",
    "Matrix Web Infotech",
  ],
  openGraph: {
    title: "Matrix Web Infotech | Website Development, Custom Software & Digital Marketing",
    description:
      "Websites, Software & Digital Growth. Built to Work Together.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-brand-palette="classic"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        bebasNeue.variable,
        syne.variable,
        instrumentSerif.variable,
        spaceGrotesk.variable,
        jetbrainsMono.variable
      )}
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-primary/15 selection:text-primary">
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute("data-brand-palette","classic");if(location.pathname==="/")document.documentElement.setAttribute("data-intro-phase","preloader");`,
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <BrandPaletteProvider>
            <LanguageProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
              >
                Skip to main content
              </a>
              <Header />
              <SmoothScrollController />
              <CursorSpotlight />
              <main id="main-content" className="min-h-[calc(100vh-4rem)]">
                {children}
              </main>
              <Footer />
              <FloatingConcierge />
            </LanguageProvider>
          </BrandPaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
