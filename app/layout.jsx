import "./globals.css";
import { Navbar } from "@/components/navbar";
import { WhatsappFloat } from "@/components/whatsapp-float";
import { getCategories } from "@/lib/data";

export const metadata = {
  title: "HEELWA | Raya Series 2026",
  description: "Modern modest fashion for women, men, and kids.",
};

export default async function RootLayout({ children }) {
  const categories = await getCategories();

  return (
    <html lang="en">
      <body>
        <Navbar categories={categories} />
        {children}
        <WhatsappFloat />
      </body>
    </html>
  );
}
