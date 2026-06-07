import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "The London Shakes — Michelin-Star Restaurant",
  description: "An intimate celebration of wood-fired open hearth cooking and modern culinary gastronomy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-black">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
