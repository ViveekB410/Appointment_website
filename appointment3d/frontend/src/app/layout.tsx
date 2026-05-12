import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "AppointX 3D", description: "Premium 3D online appointment platform" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
