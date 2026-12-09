import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { ThemeProvider } from "@/components/ThemeProvider";
import { site } from "@/data/site";
export const metadata: Metadata = {
  title: {
    default: "Ajay Kumar Prasad | Website Designer & Developer",
    template: "%s | Ajay Kumar Prasad",
  },
  description:
    "Portfolio of Ajay Kumar Prasad, Website Designer & Developer with 8+ years of experience in responsive websites, PHP, WordPress, React and modern web solutions.",
  metadataBase: new URL("https://jaiportfolio.online/"),
  openGraph: {
    title: "Ajay Kumar Prasad | Website Designer & Developer",
    description: site.intro,
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
