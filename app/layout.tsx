import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <main>
          <NuqsAdapter>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <TooltipProvider>{children}</TooltipProvider>
            </ThemeProvider>
          </NuqsAdapter>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
