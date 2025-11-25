import { Orbitron, Poppins } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  weight: ["400", "700", "900"], 
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "EMERGE 2026 – Startup Lifestyle &amp; Innovation Festival",
  description: "Startup Lifestyle &amp; Innovation Festival",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${poppins.variable}  antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
