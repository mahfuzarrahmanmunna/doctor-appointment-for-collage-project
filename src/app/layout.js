// "use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import NavBar from "@/components/Shared/NavBar/NavBar";
import Footer from "@/components/Shared/Footer/Footer";
import { Toaster } from "@/components/ui/sonner";
// pages/_app.js or layout.js
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



import NextAuthProvider from "@/providers/NextAuthProvider";
import Navbar from "@/components/Shared/NavBar/NavBar";
import AnimatedCursor from "react-animated-cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning style={{ scrollBehavior: "smooth" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <AnimatedCursor
          showSystemCursor={true}
          color="#fff"
          innerSize={8}
          outerSize={35}
          innerScale={1}
          outerScale={1.7}
          outerAlpha={0}
          outerStyle={{
            border: "2px solid rgba(0,150,255,0.8)",
            backgroundColor: "transparent",
            borderRadius: "50%",
          }}
          innerStyle={{
            backgroundColor: "rgba(0,150,255,1)",
            borderRadius: "50%",
          }}
        />
        <NextAuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="flex-grow">{children}</main>

            {/* Toast */}
            <Toaster richColors />
            {/* Footer */}
            <Footer />
          </ThemeProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}

