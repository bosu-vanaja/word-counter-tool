import "./globals.css";

export const metadata = {
  title: "Word Counter Tool",
  description: "Count words, characters, and sentences instantly"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
