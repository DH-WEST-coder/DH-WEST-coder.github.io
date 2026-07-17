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
    title: "동아리 사진 정리 방법",
    description: "동아리 사진의 폴더 구조, 셀렉, 공유용 내보내기와 NAS 백업 순서.",
    openGraph: { title: "동아리 사진 정리 방법", description: "폴더 구조부터 셀렉·공유·백업까지 한 번에 확인합니다.", type: "website" },
    twitter: { card: "summary", title: "동아리 사진 정리 방법", description: "폴더 구조부터 셀렉·공유·백업까지 한 번에 확인합니다." },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
