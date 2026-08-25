import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "JobTrack — Job Application Tracker",
  description: "Track your job applications and never miss an opportunity.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable}`}>
      <body className="font-body bg-[#090d16] text-gray-100 antialiased selection:bg-purple-600/30 selection:text-white min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
      </body>
    </html>
  );
}

