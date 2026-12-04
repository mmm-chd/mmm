import "./globals.css";
import "@/styles/sprites.css";
import { TerrariumProvider } from "@/store/TerrariumProvider";

export const metadata = {
  title: "Terrarium",
  description: "Tutup hari kerja pelan-pelan, satu tanaman sekali waktu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen">
        <TerrariumProvider>{children}</TerrariumProvider>
      </body>
    </html>
  );
}