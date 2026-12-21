import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import styles from "./christmas.module.css";
import { ChristmasMetaPixel } from "./ChristmasMetaPixel";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-christmas-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-christmas-sans",
  display: "swap",
});

export default function ChristmasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${styles.pageRoot}`}
    >
      <ChristmasMetaPixel />
      {children}
    </div>
  );
}
