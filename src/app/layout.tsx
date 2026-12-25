import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

import messages from "@/messages/en.json";
import { TRPCReactProvider } from "@/trpc/react";

export const metadata: Metadata = {
  title: messages.appName,
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  // The dashboard must never appear in search engines.
  robots: { index: false, follow: false },
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="en" dir="ltr" className={geist.variable}>
    <body>
      <TRPCReactProvider>{children}</TRPCReactProvider>
    </body>
  </html>
);

export default RootLayout;
