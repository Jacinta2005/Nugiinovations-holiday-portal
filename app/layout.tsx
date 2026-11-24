import type { Metadata } from "next";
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
      <body className={`${quicksand.variable} ${quicksand.className} antialiased min-h-full`}>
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
