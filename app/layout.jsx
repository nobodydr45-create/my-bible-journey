import "./globals.css";

export const metadata = {
  title: "My Bible Journey",
  description: "A simple personal Bible study tracker"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}