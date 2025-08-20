import type { Metadata } from "next";
import { Sriracha } from "next/font/google";
// import localFont from "next/font/local"
import "./globals.css";

const sriracha = Sriracha({
  subsets: ["latin"],  
  weight: ["400"]
});

// const IMTYC = localFont({
//   src: "./fonts/IMTYC Haemmoo Demo.ttf",
// })

export const metadata: Metadata = {
  title: "Hello Next :P",
  description: "เว็บไรไม่รู้ ฮ่าฮ่าฮ่า ทำไมคือไรไม่รู้ พิมพ์ไรเนี่ย",
  keywords: ["DTI", "SAU", "ฮ่าฮ่าฮ่า"],
  icons: {
    icon: [
      {
        url: "next.svg",
        type: "image/svg+xml",
      },
    ],
  },
  authors: [
    {
      name: "DTI SAU Team",
      url:"https://www.sautechnology.com",
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      className={sriracha.className}
      // className={IMTYC.className}
      >
        {children}
      </body>
    </html>
  );
}
