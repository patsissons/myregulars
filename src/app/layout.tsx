import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/lib/auth-context";
import { ToastProvider } from "@/components/ui/toast";
import { VaultStoreEffects } from "@/components/vault-store-effects";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description = "Remember the people at the places you go.";

// Link previews need absolute URLs, so they always point at the production
// host. public/og.png is rendered by scripts/og-image.mjs.
const previewImage = {
  url: "/og.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "MyRegulars: remember the people at the places you go. The logo and name beside a list of regulars at Blackbird Café, each with a short note.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://myregulars.app"),
  title: {
    default: "MyRegulars",
    template: "%s | MyRegulars",
  },
  description,
  applicationName: "MyRegulars",
  openGraph: {
    type: "website",
    siteName: "MyRegulars",
    title: "MyRegulars",
    description,
    url: "/",
    locale: "en_US",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyRegulars",
    description,
    images: [previewImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0f" },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('myregulars:theme');if(t==='dark'){document.documentElement.classList.add('dark')}else if(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="bg-mr-bg text-mr-text flex min-h-full flex-col">
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <VaultStoreEffects />
              {children}
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
