import type { Metadata } from "next";
import { Fredoka, Lato, Nunito, Quicksand } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/Toaster";
import { QueryProvider } from "@/lib/providers/QueryProvider";
import { AuthProvider } from "@/lib/providers/AuthProvider";
import { ErrorBoundaryWrapper } from "@/components/wrappers/ErrorBoundaryWrapper";

const quicksand = localFont({
  src: "../fonts/Quicksand-latin.woff2",
  weight: "400 700",
  display: "swap",
const euclidCircularA = localFont({
  src: [
    {
      path: "../public/fonts/EuclidCircularA-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/EuclidCircularA-LightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/EuclidCircularA-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/EuclidCircularA-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/EuclidCircularA-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/EuclidCircularA-MediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/EuclidCircularA-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/EuclidCircularA-SemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../public/fonts/EuclidCircularA-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/EuclidCircularA-Bold Italic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-euclid-circular-a",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-nunito",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Student Holiday Lesson Portal",
  description: "Nugi Innovations holiday programme for Baron, Viscount and Earl classes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth">
      <body
        className={`${euclidCircularA.variable} ${lato.variable} ${fredoka.variable} ${nunito.variable} ${quicksand.variable} ${quicksand.className} antialiased min-h-full`}
      >
        <ErrorBoundaryWrapper>
          <QueryProvider>
            <AuthProvider>
              {children}
              <Toaster />
            </AuthProvider>
          </QueryProvider>
        </ErrorBoundaryWrapper>
      </body>
    </html>
  );
}
