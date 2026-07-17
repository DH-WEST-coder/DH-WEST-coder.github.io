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
  assert.match(html, /동아리 사진 정리 방법/);
  assert.match(html, /연도 → 학기 → 활동 분류 → 행사명/);
});

test("3단계 프로세스와 핵심 안전 원칙을 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of [
    "컴퓨터로 원본 복사",
    "셀렉과 보정",
    "Google 포토에 공유",
    "NAS에 백업",
    "장축 3000px",
    "품질 92",
    "원본에서 공유용 JPEG를 새로 만든다",
    "원본 전체를 보관",
  ]) assert.match(html, new RegExp(text));
});

test("운영 체크리스트와 폴더 규칙을 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of [
    "01_위탁",
    "01_동아리위탁\\(학생회포함\\)",
    "02_학생팀위탁\\(단체사진\\)",
    "99_기타위탁",
    "02_내부활동",
    "렛미인감",
    "스리부룩북",
    "품평회_컨테스트",
    "증명사진",
    "03_출사",
    "04_기타",
    "01_1학기",
    "연도 → 학기 → 활동 분류 → 행사명",
    "MM-DD_행사명",
    "01_ORIGINAL",
    "02_CATALOG",
    "03_EXPORT_3000",
    "실제 작업 순서",
  ]) {
    assert.match(html, new RegExp(text));
  }
});
