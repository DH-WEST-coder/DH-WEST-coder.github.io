"use client";

import { useMemo, useState } from "react";

const lessons = [
  { id: "start", no: "01", title: "불러오기", note: "원본과 카탈로그 이해", done: true },
  { id: "select", no: "02", title: "셀렉", note: "좋은 컷을 고르는 기준", done: true },
  { id: "develop", no: "03", title: "현상", note: "빛과 색을 다듬는 법" },
  { id: "mask", no: "04", title: "마스킹", note: "원하는 곳만 정교하게" },
  { id: "preset", no: "05", title: "프리셋", note: "내 스타일 저장하기" },
  { id: "export", no: "06", title: "내보내기", note: "용도에 맞는 최종 설정" },
];

const curriculum = [
  ["01", "불러오기", "RAW를 안전하게 가져오고 카탈로그와 1:1 미리보기를 이해합니다.", "카탈로그 · 미리보기"],
  ["02", "셀렉", "격자 보기와 별점을 이용해 보정할 사진만 빠르게 고릅니다.", "G · E · 별점"],
  ["03", "기본 현상", "히스토그램을 읽고 흰색, 검정, 노출 순서로 밝기를 잡습니다.", "노출 · 계조"],
  ["04", "마스킹", "하늘과 피사체를 나눠 시선이 머물 곳만 다듬습니다.", "피사체 · 하늘"],
  ["05", "프리셋", "반복할 스타일은 저장하되 사진마다 노출을 다시 확인합니다.", "XMP · 일관성"],
  ["06", "내보내기", "배포용과 소장용을 나눠 크기와 품질을 결정합니다.", "JPEG · sRGB"],
];

const bars = [12, 20, 32, 52, 77, 94, 82, 68, 50, 34, 20, 11];

export default function Home() {
  const [compare, setCompare] = useState(56);
  const [exposure, setExposure] = useState(65);
  const [highlights, setHighlights] = useState(-42);
  const [shadows, setShadows] = useState(28);
  const [checks, setChecks] = useState([true, true, false, false]);
  const completeCount = checks.filter(Boolean).length;
  const afterFilter = useMemo(
    () => `brightness(${1 + exposure / 260}) saturate(1.08) contrast(${1 + Math.abs(highlights) / 700})`,
    [exposure, highlights],
  );
  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="site-shell">
      <aside className="sidebar" aria-label="학습 로드맵">
        <button className="brand" onClick={() => jump("top")} aria-label="처음으로">
          <span className="brand-mark">빛</span>
          <span><strong>빛을 읽는 연습</strong><small>Lightroom workbook</small></span>
        </button>
        <p className="nav-label">학습 로드맵</p>
        <nav className="lesson-nav">
          {lessons.map((lesson) => (
            <button key={lesson.id} className={`lesson-link ${lesson.id === "develop" ? "active" : ""}`}
              onClick={() => jump(lesson.id === "develop" ? "practice" : lesson.id)}>
              <span className="lesson-no">{lesson.done ? "✓" : lesson.no}</span>
              <span><strong>{lesson.no} {lesson.title}</strong><small>{lesson.note}</small></span>
            </button>
          ))}
        </nav>
        <div className="side-progress">
          <span><small>전체 진도</small><b>33%</b></span>
          <div className="progress-track"><i style={{ width: "33%" }} /></div>
          <p>숫자는 정답이 아닙니다.<br />사진을 보며 방향을 익히세요.</p>
        </div>
      </aside>

      <main id="top">
        <header className="topbar">
          <a className="mobile-brand" href="#top">빛을 읽는 연습</a>
          <nav aria-label="주요 메뉴"><a href="#course">학습 순서</a><a href="#diagnosis">문제 해결</a><a href="#export">내보내기</a></nav>
          <a className="top-cta" href="#practice">첫 보정 시작</a>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">사진 입문자를 위한 Lightroom 워크북</p>
            <h1>슬라이더를 외우지 말고,<br /><em>빛의 관계</em>를 고치세요.</h1>
            <p className="hero-desc">사진을 불러오고, 좋은 컷을 고르고, 빛과 색을 다듬어 내보내는 흐름부터. 각 기능 뒤에는 “왜 내 사진이 이상하지?”에 답하는 실전 예시가 붙습니다.</p>
            <div className="hero-actions"><a className="button primary" href="#practice">실습으로 시작</a><a className="button secondary" href="#course">전체 순서 보기</a></div>
          </div>
          <div className="hero-board" aria-label="라이트룸 학습 흐름 미리보기">
            <div className="hero-histogram"><span>HISTOGRAM</span><div>{bars.map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><small>검정 <b>중간톤</b> 흰색</small></div>
            <div className="hero-photo"><div className="abstract-scene bright"><span className="sun" /><span className="ridge one" /><span className="ridge two" /><span className="water" /></div><span className="photo-pill">AFTER</span></div>
            <div className="floating-note"><b>오늘의 원칙</b><p>히스토그램은 지도.<br />최종 판단은 사진.</p></div>
          </div>
        </section>

        <section className="flow-strip" aria-label="4단계 기본 흐름">
          <p><strong>한 장이 완성되는 순서</strong><small>4-step workflow</small></p>
          {["불러오기", "셀렉", "현상", "내보내기"].map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b></div>)}
        </section>

        <section className="section practice-section" id="practice">
          <div className="section-heading">
            <div><p className="eyebrow">Lesson 03 · 빛 보정 기초</p><h2>인물은 어둡고, 하늘은 너무 밝아요</h2></div>
            <p>노출과 하이라이트를 구분하면 하늘은 살리고 피사체는 밝힐 수 있습니다.</p>
          </div>
          <div className="practice-grid">
            <article className="practice-card">
              <div className="card-head"><span className="tag">문제 해결 예시</span><span className="hint">손잡이를 움직여 비교</span></div>
              <div className="compare-stage">
                <div className="compare-layer before"><div className="abstract-scene"><span className="sun" /><span className="ridge one" /><span className="ridge two" /><span className="water" /><span className="subject" /></div><span className="photo-pill">BEFORE</span></div>
                <div className="compare-layer after" style={{ clipPath: `inset(0 ${100 - compare}% 0 0)` }}><div className="abstract-scene bright" style={{ filter: afterFilter }}><span className="sun" /><span className="ridge one" /><span className="ridge two" /><span className="water" /><span className="subject" /></div><span className="photo-pill after-pill">AFTER</span></div>
                <span className="compare-line" style={{ left: `${compare}%` }} /><span className="compare-handle" style={{ left: `${compare}%` }}>↔</span>
                <input className="compare-input" type="range" min="8" max="92" value={compare} onChange={(event) => setCompare(Number(event.target.value))} aria-label="보정 전후 비교" />
                <div className="photo-note"><b>왜 이렇게 조절하나요?</b>전체 노출은 조금 올리고 하이라이트는 낮춰 밝은 하늘의 결을 지킵니다.</div>
              </div>
              <div className="adjustments">
                <Adjustment label="노출" value={exposure} min={-100} max={100} display={`${exposure >= 0 ? "+" : ""}${(exposure / 100).toFixed(2)}`} onChange={setExposure} />
                <Adjustment label="하이라이트" value={highlights} min={-100} max={100} display={`${highlights}`} onChange={setHighlights} />
                <Adjustment label="그림자" value={shadows} min={-100} max={100} display={`+${shadows}`} onChange={setShadows} />
              </div>
            </article>

            <aside className="practice-side">
              <section className="panel">
                <div className="panel-title"><h3>히스토그램 읽기</h3><span>밝기 분포</span></div>
                <div className="histogram">{bars.map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                <div className="histogram-label"><span>검정</span><span>중간톤</span><span>흰색</span></div>
                <p className="panel-tip">야경은 왼쪽, 밝은 배경은 오른쪽으로 치우칠 수 있습니다. 중앙 정렬이 목표는 아닙니다.</p>
              </section>
              <section className="panel">
                <div className="panel-title"><h3>오늘의 체크리스트</h3><span>{completeCount}/4</span></div>
                <div className="checklist">
                  {["클리핑 경고 켜기", "전체 노출 먼저 맞추기", "하이라이트 복원하기", "전후 비교하고 저장하기"].map((item, index) => (
                    <label className="check" key={item}><input type="checkbox" checked={checks[index]} onChange={() => setChecks((current) => current.map((checked, i) => i === index ? !checked : checked))} /><span>{item}</span><small>{checks[index] ? "완료" : "대기"}</small></label>
                  ))}
                </div>
              </section>
              <section className="coach"><span>?</span><div><b>코치 한마디</b><p>숫자보다 경계와 피부색을 먼저 보세요. 자연스러우면 그 값이 맞습니다.</p></div></section>
            </aside>
          </div>
        </section>

        <section className="section course-section" id="course">
          <div className="section-heading"><div><p className="eyebrow">Course map</p><h2>기능을 순서대로, 문제는 바로 옆에서</h2></div><p>Lightroom Classic 기준. 모바일·클라우드 버전은 메뉴 위치가 다를 수 있습니다.</p></div>
          <div className="course-grid">
            {curriculum.map(([no, title, description, tools]) => (
              <article className="course-card" id={lessons[Number(no) - 1]?.id} key={no}><span>{no}</span><small>{tools}</small><h3>{title}</h3><p>{description}</p><a href={no === "03" ? "#practice" : "#diagnosis"}>{no === "03" ? "실습 다시 보기" : "핵심 예시 보기"} <b>↗</b></a></article>
            ))}
          </div>
        </section>

        <section className="section diagnosis-section" id="diagnosis">
          <div className="section-heading"><div><p className="eyebrow">Quick diagnosis</p><h2>내 사진이 왜 이상하지?</h2></div><p>증상을 먼저 고르면 관련 기능과 첫 조절 방향을 빠르게 찾을 수 있습니다.</p></div>
          <div className="diagnosis-grid">
            <article><span>빛</span><h3>하늘이 하얗게 날아갔어요</h3><p>하이라이트를 낮추고 흰색 계열을 확인하세요. 이미 완전한 흰색이면 복원이 제한됩니다.</p><b>하이라이트 ↓ · 흰색 확인</b></article>
            <article><span>색</span><h3>실내 사진이 너무 노래요</h3><p>화이트 밸런스의 색온도를 낮춥니다. 흰 벽이나 회색 물체를 기준으로 확인하세요.</p><b>색온도 ↓ · 색조 미세 조절</b></article>
            <article><span>디테일</span><h3>야경에 노이즈가 많아요</h3><p>밝기를 과하게 끌어올리지 말고 노이즈 감소 후 샤프닝 마스크를 적용하세요.</p><b>광도 노이즈 ↑ · 샤프닝 절제</b></article>
          </div>
        </section>

        <section className="section export-section" id="export">
          <div className="export-copy"><p className="eyebrow">마지막 5분</p><h2>보정이 끝났다면<br />용도에 맞게 내보내세요.</h2><p>원본은 건드리지 않습니다. 배포용과 소장용 파일을 분리하면 화질과 용량을 함께 관리할 수 있습니다.</p></div>
          <div className="export-cards">
            <article><span>배포용</span><h3>빠르게 공유</h3><dl><div><dt>형식</dt><dd>JPEG</dd></div><div><dt>품질</dt><dd>92</dd></div><div><dt>긴 가장자리</dt><dd>3000 px</dd></div><div><dt>색 공간</dt><dd>sRGB</dd></div></dl></article>
            <article><span>소장용</span><h3>최대 품질 보관</h3><dl><div><dt>형식</dt><dd>JPEG / TIFF</dd></div><div><dt>품질</dt><dd>100</dd></div><div><dt>크기 조정</dt><dd>사용 안 함</dd></div><div><dt>원본</dt><dd>별도 보관</dd></div></dl></article>
          </div>
        </section>

        <footer><strong>빛을 읽는 연습</strong><p>외우기보다 한 장을 끝까지 보정해보세요.</p><a href="#top">맨 위로 ↑</a></footer>
      </main>
    </div>
  );
}

function Adjustment({ label, value, min, max, display, onChange }: {
  label: string; value: number; min: number; max: number; display: string; onChange: (value: number) => void;
}) {
  return <label className="adjustment"><span>{label}</span><input type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} /><b>{display}</b></label>;
}
