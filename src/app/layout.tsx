import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Daniell A | AI & Machine Learning Engineer",
  description:
    "Personal portfolio of Daniell A — AI & Machine Learning Engineer. Specializing in Deep Learning, NLP, Generative AI, Computer Vision, and full-stack systems.",
  keywords: [
    "AI Engineer",
    "Machine Learning Engineer",
    "Deep Learning",
    "Computer Vision",
    "Generative AI",
    "LLMs",
    "NLP",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Daniell A" }],
  openGraph: {
    title: "Daniell A | AI & Machine Learning Engineer Portfolio",
    description:
      "AI & Machine Learning Engineer specializing in Deep Learning, NLP, Generative AI, and high-performance intelligent applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050816" />
      </head>
      <body className="min-h-screen bg-[#050816] text-[#e4e4ef]">{children}</body>
    </html>
  );
}
