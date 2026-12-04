import "./globals.css";

export const metadata = {
  title: "Terrarium",
  description: "Your Productivity Companion, Right Where You Work."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
