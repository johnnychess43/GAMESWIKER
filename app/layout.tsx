import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GAMESWIKER — Play. Stream. Connect. Conquer.",
  description: "Your world. Your games. Your community. Join gamers worldwide on GAMESWIKER."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}