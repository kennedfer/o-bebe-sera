import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { get } from "./actions/config";
import { InfoProvider, Infos } from "@/providers/InfoProvider";
import { Metadata } from "next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const infos = await get() as Infos;

  return {
    title: `O bebê da ${infos.momsName} será?`
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const infos = await get() as Infos; 

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <InfoProvider infos={infos}>
        {children}
        </InfoProvider>
      </body>
    </html>
  );
}
