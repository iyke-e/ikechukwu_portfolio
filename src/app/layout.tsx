import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/ui/ThemeProvider";
import CursorFollower from "@/components/ui/CursorFollower";

export const metadata: Metadata = {
  title: "Ikechukwu Egwim — Mobile Developer",
  description:
    "Minimal portfolio of Ikechukwu Egwim, a mobile developer specializing in React Native and Flutter. Major projects include LincHere, Voice of the East, and CrestMonie.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head></head>
      <body id="top" className="antialiased">
        <ThemeProvider>
          <CursorFollower />
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
