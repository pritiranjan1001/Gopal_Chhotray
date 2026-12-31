import { Manrope, Noto_Serif_Oriya } from "next/font/google";

export const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

export const oriya = Noto_Serif_Oriya({
  weight: ["400", "600"],
  subsets: ["oriya", "latin"],
  display: "swap",
  variable: "--font-oriya",
});
