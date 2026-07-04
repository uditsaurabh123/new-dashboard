import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "WorkYodha — Execution Command Layer",
  description: "AI COO execution command layer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body bg-void text-ink">
        <StoreProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 px-6 py-6 lg:px-10 lg:py-8 max-w-[1400px] overflow-x-hidden">
              {children}
            </main>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
