import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SetupNotice from "@/components/SetupNotice";

export const metadata: Metadata = {
  title: "MediAssist - Smart Medical Assistant",
  description: "Find nearby hospitals, book appointments, and get AI-powered medical assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 antialiased">
        <Navbar />
        {children}
        <SetupNotice />
      </body>
    </html>
  );
}
