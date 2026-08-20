import { Fragment } from "react";
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
// THEME PROVIDER
import StyledComponentsRegistry from "@lib/registry";
// APP PROVIDER
import { AppProvider } from "@context/app-context";
import StyledContext from "@context/StyledContext";

import Header from "@component/header/Header";
import Topbar from "@component/topbar";

import MobileNavigationBar from "@component/mobile-navigation";


const openSans = Open_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UCare Phamarcy - The Best Pharmacy in Town",
  description:
    "UCare Pharmacy is the best pharmacy in town. We provide the best quality medicine and healthcare products. We are here to take care of you.",
  // authors: [{ name: "UI-LIB", url: "https://ui-lib.com" }],
  // keywords: ["e-commerce", "e-commerce template", "next.js", "react", "bonik"]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={openSans.className}>
        <StyledComponentsRegistry>
          <AppProvider>
            <StyledContext>
              <Topbar />
              <Header />
              {children}
              <MobileNavigationBar />
            </StyledContext>
          </AppProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
