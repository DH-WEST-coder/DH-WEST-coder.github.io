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
    description: "왜 Lightroom을 쓰는지부터 실제 화면 위치, 셀렉, 현상, 마스킹과 내보내기까지 직접 익히는 입문 워크북.",
    openGraph: { title: "빛을 읽는 연습", description: "실제 화면과 웹 실습으로 배우는 Lightroom 입문 워크북", type: "website", images: [{ url: new URL("/og.png", base), width: 1200, height: 630, alt: "빛을 읽는 연습 Lightroom 워크북" }] },
    twitter: { card: "summary_large_image", title: "빛을 읽는 연습", description: "실제 화면과 웹 실습으로 배우는 Lightroom 입문 워크북", images: [new URL("/og.png", base)] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
