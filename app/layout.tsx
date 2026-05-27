import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Trend Profit Finder – Find Profitable Etsy Trends Before They Peak",
  description: "Identifies emerging Etsy product trends with low competition and high profit potential. Get alerts when profitable opportunities are detected."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="499a8e68-62b8-429b-95d5-0c40df83f3b9"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
