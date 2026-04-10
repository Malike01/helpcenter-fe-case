import { Inter } from "next/font/google";
import "@/app/globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Yardım Merkezi - itemAVM",
  description: "itemAVM Yardım Merkezi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          "min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/30 flex flex-col",
        )}
      >
        {/* Header (Full Width) */}
        <Header />
        <div className="flex flex-1 overflow-hidden w-full mx-auto pt-4">
          {/* Desktop Sidebar Area */}
          <aside className="hidden md:flex flex-col w-[400px] shrink-0 h-full overflow-hidden">
            <Sidebar className="w-full" />
          </aside>
          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto flex flex-col items-center bg-background border-l border-border">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
