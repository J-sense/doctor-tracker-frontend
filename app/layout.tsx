import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import QueryClientProviders from "@/src/providers/QueryProvider";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CareGuide | Healthcare Admin",
  description: "Manage doctors, patients, and healthcare operations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <QueryClientProviders>
        <body className="min-h-full flex flex-col">
          <Toaster position="top-center" />
          {children}
        </body>
      </QueryClientProviders>
    </html>
  );
}
