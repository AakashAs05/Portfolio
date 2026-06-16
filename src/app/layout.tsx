import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aakash Satheesh — AI, Data & Automation",
  description:
    "Portfolio of Aakash Satheesh, a student and early-career builder exploring AI, data, and automation through projects, research, and workflow systems.",
  keywords: [
    "Aakash Satheesh",
    "Data Science",
    "AI",
    "Machine Learning",
    "Portfolio",
    "University of Sydney",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
