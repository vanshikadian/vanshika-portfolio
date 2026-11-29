import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vanshika Kadian",
  description:
    "Vanshika Kadian, MS Data Science at Michigan State. Data science, applied ML and quant research.",
  openGraph: {
    title: "Vanshika Kadian",
    description:
      "Vanshika Kadian, MS Data Science at Michigan State. Data science, applied ML and quant research.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
