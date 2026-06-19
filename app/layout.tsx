import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/ThemeProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "LPK Kaidou | Program Magang dan Tokutei Ginou Jepang",
  description:
    "LPK Kaidou menyediakan program Magang dan Tokutei Ginou Jepang.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        poppins.variable,
        playfairDisplay.variable
      )}
    >
<body   className="
    min-h-screen
    bg-background
    text-foreground
    transition-colors
    duration-300
  ">
  <ThemeProvider>
  {children}
  </ThemeProvider>
</body>
    </html>
  );
}