import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Post a job with your budget and see how many companies have quoted.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-slate-50 font-sans text-slate-900 antialiased">
        <SiteHeader />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
