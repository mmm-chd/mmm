import "./globals.css";

export const metadata = {
  title: "Terrarium API",
  description: "Terrarium productivity companion API"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
