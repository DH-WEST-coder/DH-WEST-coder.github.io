import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  return {
    metadataBase: base,
    title: "빛을 읽는 연습 | Lightroom 입문 워크북",
    description: "사진을 불러오고, 셀렉하고, 보정해 내보내는 과정을 실습으로 배우는 Lightroom 입문 가이드.",
    openGraph: { title: "빛을 읽는 연습", description: "사진 입문자를 위한 Lightroom 워크북", type: "website", images: [{ url: new URL("/og.png", base), width: 1200, height: 630, alt: "빛을 읽는 연습 Lightroom 워크북" }] },
    twitter: { card: "summary_large_image", title: "빛을 읽는 연습", description: "사진 입문자를 위한 Lightroom 워크북", images: [new URL("/og.png", base)] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
