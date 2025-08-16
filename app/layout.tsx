import type { Metadata } from "next";
import { Inter, Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quantro — Custom Websites & Full-Stack Digital Solutions",
  description:
    "Professional web development services specializing in custom websites, web applications, and intelligent automation solutions for modern businesses.",
  keywords:
    "web development, custom websites, full-stack development, automation, React, Next.js, digital solutions",
  authors: [{ name: "Quantro" }],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Quantro — Custom Websites & Full-Stack Digital Solutions",
    description:
      "Professional web development services specializing in custom websites, web applications, and intelligent automation solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantro — Custom Websites & Full-Stack Digital Solutions",
    description:
      "Professional web development services specializing in custom websites, web applications, and intelligent automation solutions.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} ${montserrat.variable} font-inter`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
