import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hernando Mondragon's Links",
  description: "CEO of Mondragon Food Products — contact links and company info.",
  openGraph: {
    title: "Hernando Mondragon | Mondragon Food Products",
    description: "CEO of Mondragon Food Products — contact links and company info.",
    url: "https://mondragonlinks.norielgecolea.com",
    siteName: "Hernando Mondragon's Links",
    images: [
      {
        url: "https://mondragonlinks.norielgecolea.com/mondragon_logo.png",
        width: 630,
        height: 630,
        alt: "Mondragon Food Products",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
