import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLAWLEZ — Adding Memories to Life",
  description: "Thoughtfully planned celebrations and timeless photography. Weddings, engagements, birthdays and events by FLAWLEZ.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
