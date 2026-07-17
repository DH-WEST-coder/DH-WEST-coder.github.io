import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("사진 관리 가이드를 한국어로 렌더링한다", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<html lang="ko">/i);
  assert.match(html, /PHOTO ARCHIVE/);
  assert.match(html, /동아리 사진 관리 가이드/);
});

test("3단계 프로세스와 핵심 안전 원칙을 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of [
    "로컬에서 셀렉",
    "온라인 배포",
    "NAS에 백업",
    "장축 3000px",
    "원본에서 내보내되",
    "촬영 원본 전체를 NAS에 백업",
    "CLUB_WEB_3000",
  ]) assert.match(html, new RegExp(text));
});

test("운영 체크리스트와 폴더 규칙을 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of [
    "01_위탁",
    "99_기타위탁",
    "02_내부활동",
    "렛미인감",
    "스리부룩북",
    "품평회_컨테스트",
    "증명사진",
    "03_출사",
    "04_기타",
    "01_1학기",
    "연도 / 학기 / 행사명",
    "MM-DD_행사명",
    "01_ORIGINAL",
    "02_CATALOG",
    "03_EXPORT_3000",
    "촬영 작업 완료 체크",
  ]) {
    assert.match(html, new RegExp(text));
  }
});
