import "./globals.css";
import "@/styles/sprites.css";
import { TerrariumProvider } from "@/store/TerrariumProvider";
import { Pixelify_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";

const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" });

export const metadata = {
  title: "Hesper",
  description: "Tutup hari kerja pelan-pelan, satu tanaman sekali waktu.",
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={pixel.variable}>
      <body className="min-h-screen">
        <AppProviders><TerrariumProvider>{children}</TerrariumProvider></AppProviders>
      </body>
    </html>
  );
}