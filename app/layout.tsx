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
    title: "PHOTO ARCHIVE | 동아리 사진 관리 가이드",
    description: "동아리 사진을 잃지 않고, 빠르게 고르고, 가볍게 공유하는 3단계 사진 관리 프로세스.",
    openGraph: { title: "PHOTO ARCHIVE", description: "셀렉 · 공유 · 백업, 동아리 사진 관리의 하나의 약속", type: "website", images: [{ url: new URL("/og-photo-archive.png", base), width: 1200, height: 630, alt: "PHOTO ARCHIVE 동아리 사진 관리 가이드" }] },
    twitter: { card: "summary_large_image", title: "PHOTO ARCHIVE", description: "셀렉 · 공유 · 백업, 동아리 사진 관리의 하나의 약속", images: [new URL("/og-photo-archive.png", base)] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
