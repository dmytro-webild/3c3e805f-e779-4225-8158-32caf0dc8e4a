import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Lato } from "next/font/google";



export const metadata: Metadata = {
  title: 'MedPriceCheck: Healthcare Cost Transparency Platform',
  description: 'Real procedure prices for employers to control claims costs and employees to gain transparency. Validate willingness to pay, fund consumer growth with B2B revenue.',
  keywords: ["healthcare costs, medical claims, cost transparency, employer benefits, HR, employee out-of-pocket, MRI cost, hospital pricing, MedPriceCheck, health tech, SaaS"],
  openGraph: {
    "title": "MedPriceCheck: Healthcare Cost Transparency Platform",
    "description": "Real procedure prices for employers to control claims costs and employees to gain transparency.",
    "url": "https://www.medpricecheck.com",
    "siteName": "MedPriceCheck",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/medic-recommending-supplements-painkillers-medical-insurance_482257-124742.jpg",
        "alt": "MedPriceCheck dashboard showing healthcare analytics"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "MedPriceCheck: Healthcare Cost Transparency Platform",
    "description": "Real procedure prices for employers to control claims costs and employees to gain transparency.",
    "images": [
      "http://img.b2bpic.net/free-photo/medic-recommending-supplements-painkillers-medical-insurance_482257-124742.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${lato.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
