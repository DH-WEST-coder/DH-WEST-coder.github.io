import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("Lightroom 워크북을 서버 렌더링한다", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html lang="ko">/i);
  assert.match(html, /빛을 읽는 연습/);
  assert.match(html, /Lightroom 입문 워크북/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("핵심 학습 콘텐츠를 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of ["왜 Lightroom인가", "불러오기", "셀렉", "현상", "마스킹", "프리셋", "내보내기", "히스토그램"]) assert.match(html, new RegExp(text));
});

test("여섯 기능 실습의 조작 안내를 포함한다", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const text of [
    "실제 가져오기 창의 순서를 먼저 익힙니다",
    "별점은 품질, 플래그는 결정",
    "밝기보다 먼저 관계를 봅니다",
    "마스크 방식",
    "프리셋 만들기",
    "용도에 맞는 파일을 만듭니다",
  ]) assert.match(source, new RegExp(text));
});

test("실제 화면 가이드와 기기 저장 기능을 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  assert.match(html, /실제 Lightroom Classic/);
  assert.match(html, /한 번 조절하고, 여러 장에 적용/);
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /library-loupe\.jpg/);
  assert.match(source, /localStorage/);
  assert.match(source, /증상으로 바로 찾기/);
});

test("Lightroom Classic 모듈 지도를 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of ["상단 탭은 작업 목적을 바꾸는 모듈입니다", "라이브러리", "현상", "지도", "책", "슬라이드 쇼", "인쇄", "웹"]) {
    assert.match(html, new RegExp(text));
  }
  assert.match(html, /초보 핵심 동선/);
});

test("라이브러리·현상 구조와 5단계 불러오기를 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of [
    "라이브러리와 현상은 같은 자리, 다른 역할",
    "왼쪽 패널",
    "중앙 보기",
    "오른쪽 패널",
    "필름 스트립",
    "실제 가져오기 창의 순서를 먼저 익힙니다",
    "사진 및 비디오 가져오기",
    "가져오기 준비",
    "카탈로그 백업과 사진 백업은 다릅니다",
  ]) assert.match(html, new RegExp(text));
});

test("라이브러리 보기와 5단계 셀렉 실습을 포함한다", async () => {
  const response = await render();
  const html = await response.text();
  for (const text of [
    "많이 찍고, 기준으로 좁힙니다",
    "격자로 훑기",
    "크게 확인",
    "후보끼리 비교",
    "평가 표시",
    "최종 필터",
    "격자",
    "확대경",
    "비교",
    "통람",
    "별점은 품질, 플래그는 결정",
  ]) assert.match(html, new RegExp(text));
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const shortcut of ["G", "E", "C", "N"]) assert.match(source, new RegExp(`\"${shortcut}\"`));
  for (const shortcut of ["P", "X", "U"]) assert.match(source, new RegExp(`<kbd>${shortcut}</kbd>`));
});
