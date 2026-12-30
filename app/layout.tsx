import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const figtree = localFont({
  src: "../public/fonts/Figtree-VariableFont_wght.ttf",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Lineup",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", figtree.variable)}
    >
      <body className="min-h-full flex flex-col">
        <main>
          <NuqsAdapter>{children}</NuqsAdapter>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
