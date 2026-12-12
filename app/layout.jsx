import "./globals.css";
import PWARegister from "./pwa-register";

export const metadata = {
  title: "My Bible Journey",
  description: "Your personal New World Translation Bible study companion.",
  manifest: "/manifest.json",
  applicationName: "My Bible Journey",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Bible Journey" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  themeColor: "#315b48"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><PWARegister />{children}</body>
    </html>
  );
}