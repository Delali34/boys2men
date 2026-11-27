import { Inter, Instrument_Sans } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const title = "Men Evolving Network | Building Men of Purpose";
const description =
  "A mentorship network for young men in Ghana, aged 18–30. Real mentors, honest conversations and a community that helps you become a man of purpose.";

export const metadata = {
  metadataBase: new URL("https://boys2men-six.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://boys2men-six.vercel.app",
    siteName: "Men Evolving Network",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Men Evolving Network — Building Men of Purpose",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#0054A6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${display.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
