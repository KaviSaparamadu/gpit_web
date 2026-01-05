// src/app/layout.js or RootLayout.js
import { Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/layout/footer/page";
import Header from "@/layout/header/page";

// Import Poppins
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], 
});

export const metadata = {
  title: "Gpit",
  description: "Software Development Drive Train",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased flex flex-col min-h-screen`}>
        <Header />

        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
