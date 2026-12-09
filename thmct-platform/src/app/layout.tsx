import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Te Houtaewa Māori Charitable Trust (THMCT)",
    template: "%s · THMCT",
  },
  description:
    "Strengthening lives through care, wisdom, and culture — rooted locally, reaching globally. Rongoā Māori healing, education (Mātauranga) and cultural experiences (Tāpoi) across Te Tai Tokerau.",
  metadataBase: new URL("https://thmct.co.nz"),
  openGraph: {
    title: "Te Houtaewa Māori Charitable Trust (THMCT)",
    description:
      "Holistic, culturally rooted Rongoā Māori healing, education and tourism across the Far North.",
    type: "website",
    locale: "en_NZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ" className={montserrat.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
