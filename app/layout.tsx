import type { Metadata } from "next";
import { headers } from "next/headers";
import { RouteTransitionLoader } from "./route-transition-loader";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const title = "Dental Liberty — стоматология в Ростове-на-Дону";
  const description =
    "Стоматология Dental Liberty: терапия, ортопедия, хирургия, имплантация и профессиональная гигиена. Ростов-на-Дону, проспект Сиверса, 32.";

  return {
    metadataBase: new URL(`${protocol}://${host}`),
    title: {
      default: title,
      template: "%s — Dental Liberty",
    },
    description,
    icons: {
      icon: "/og.png",
      shortcut: "/og.png",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "ru_RU",
      images: [{ url: "/og.png", width: 1792, height: 1024, alt: "Dental Liberty" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <RouteTransitionLoader />
        {children}
      </body>
    </html>
  );
}
