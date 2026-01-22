import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";
import ToastContainer from "@/components/ToastContainer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DvarahXCoins",
  description: "Blockchain Exchange",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppProvider>
                  <div className="min-h-screen relative bg-[#fcfcfc]">
                    <Header />
                    <ToastContainer />
                    <main className="pt-20">
                      {children}
                    </main>
                  </div>
                </AppProvider>
      </body>
    </html>
  );
}
