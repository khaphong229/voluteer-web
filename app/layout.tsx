import type { Metadata } from "next";
import "./globals.css";
import "@/styles/colors.css";
import "@/styles/spacing.css";
import "@/styles/typography.css";

export const metadata: Metadata = {
  title: "Voluteer App",
  description: "Connect. Volunteer. Make a difference.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
