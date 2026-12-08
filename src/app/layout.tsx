import type { Metadata } from "next";
import "@/styles/globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { assetUrl } from "@/utils/assetUrl";

export const metadata: Metadata = {
  title: "SFL",
  description: "The Official Summit Football League Site",
  icons: {
    icon: assetUrl("/images/sfl-logo.svg"),
    shortcut: assetUrl("/images/sfl-logo.svg"),
    apple: assetUrl("/images/sfl-logo.svg"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50">
          <Nav />
        </header>
        <main>
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}