import "./globals.css";

export const metadata = {
  title: "Products - Next.js Microfrontend",
  description: "Products section migrated to Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
