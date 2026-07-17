"use client";

import { useEffect, useMemo, useState } from "react";

type LessonProps = { onComplete: () => void; completed: boolean };

const lessons = [
  { no: "00", key: "why", title: "왜 Lightroom인가", note: "사진 작업의 전체 흐름", time: "5분" },
  { no: "01", key: "import", title: "불러오기", note: "원본과 카탈로그 이해", time: "6분" },
  { no: "02", key: "select", title: "셀렉", note: "좋은 컷을 고르는 기준", time: "8분" },
  { no: "03", key: "develop", title: "기본 현상", note: "빛과 색을 다듬는 법", time: "12분" },
  { no: "04", key: "mask", title: "마스킹", note: "원하는 곳만 정교하게", time: "11분" },
  { no: "05", key: "preset", title: "프리셋", note: "내 스타일 저장하기", time: "7분" },
  { no: "06", key: "export", title: "내보내기", note: "용도에 맞는 최종 설정", time: "5분" },
] as const;

const bars = [12, 20, 32, 52, 77, 94, 82, 68, 50, 34, 20, 11];

export default function Home() {
  const [active, setActive] = useStoredState("lr-active-lesson", 0);
  const [completed, setCompleted] = useStoredState("lr-completed", [false, false, false, false, false, false, false]);
  const [issue, setIssue] = useStoredState<"sky" | "yellow" | "noise">("lr-quick-issue", "sky");
  const lesson = lessons[active];
  const doneCount = completed.filter(Boolean).length;
  const total = lessons.length;

  useEffect(() => {
    if (completed.length !== 6) return;
    setCompleted([false, ...completed]);
    setActive((current) => Math.min(current + 1, lessons.length - 1));
  }, [completed, setActive, setCompleted]);

  const markComplete = () => {
    setCompleted((current) => current.map((done, index) => index === active ? true : done));
  };

  const goNext = () => {
    markComplete();
    setActive((current) => Math.min(current + 1, lessons.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLesson = (index: number) => {
    setActive(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetCourse = () => {
    if (!window.confirm("이 기기에 저장된 진도와 모든 실습값을 초기화할까요?")) return;
    Object.keys(window.localStorage).filter((key) => key.startsWith("lr-")).forEach((key) => window.localStorage.removeItem(key));
    window.location.reload();
  };

  return (
    <div className="site-shell">
      <aside className="sidebar" aria-label="학습 로드맵">
        <button className="brand" onClick={() => openLesson(0)} aria-label="첫 단계로 이동">
          <span className="brand-mark">빛</span>
          <span><strong>빛을 읽는 연습</strong><small>Lightroom workbook</small></span>
        </button>
        <p className="nav-label">학습 로드맵</p>
        <nav className="lesson-nav">
          {lessons.map((item, index) => (
            <button
              key={item.key}
              className={`lesson-link ${active === index ? "active" : ""}`}
              onClick={() => openLesson(index)}
              aria-current={active === index ? "step" : undefined}
            >
              <span className="lesson-no">{completed[index] ? "✓" : item.no}</span>
              <span><strong>{item.no} {item.title}</strong><small>{item.note}</small></span>
              <em>{item.time}</em>
            </button>
          ))}
        </nav>
        <div className="side-progress">
          <span><small>전체 진도</small><b>{doneCount}/{total}</b></span>
          <div className="progress-track"><i style={{ width: `${doneCount / total * 100}%` }} /></div>
          <p>{doneCount === total ? "첫 보정 코스 완료." : "진도와 조절값은 이 기기에 저장됩니다."}</p>
        </div>
      </aside>

      <main id="top">
        <header className="topbar">
          <button className="mobile-brand" onClick={() => openLesson(0)}>빛을 읽는 연습</button>
          <p className="breadcrumb">코스 <span>/</span> {lesson.title} <span>/</span> <b>{lesson.note}</b></p>
          <div className="top-progress"><span>{Math.round(doneCount / total * 100)}%</span><div className="progress-track"><i style={{ width: `${doneCount / total * 100}%` }} /></div></div>
          <span className="lab-badge">LAB {lesson.no}</span>
        </header>

        <section className="workspace">
          <div className="workspace-heading">
            <div>
              <p className="eyebrow">Lesson {lesson.no} · {lesson.key}</p>
              <h1>{lesson.title}</h1>
              <p>{lesson.note}. 설명을 읽고 바로 조작해 결과를 확인하세요.</p>
              <span className={`mode-label ${active === 0 ? "actual" : ""}`}>{active === 0 ? "실제 화면 + 웹 실습" : "학습용 웹 시뮬레이션"}</span>
            </div>
            <div className={`status-chip ${completed[active] ? "done" : ""}`}>
              <span>{completed[active] ? "✓" : lesson.no}</span>
              <div><small>현재 상태</small><b>{completed[active] ? "실습 완료" : "실습 진행 중"}</b></div>
            </div>
          </div>

          <div className="module-shell">
            <div hidden={active !== 0}><WhyLesson onComplete={markComplete} completed={completed[0]} /></div>
            <div hidden={active !== 1}><ImportLesson onComplete={markComplete} completed={completed[1]} /></div>
            <div hidden={active !== 2}><SelectLesson onComplete={markComplete} completed={completed[2]} /></div>
            <div hidden={active !== 3}><DevelopLesson onComplete={markComplete} completed={completed[3]} /></div>
            <div hidden={active !== 4}><MaskLesson onComplete={markComplete} completed={completed[4]} /></div>
            <div hidden={active !== 5}><PresetLesson onComplete={markComplete} completed={completed[5]} /></div>
            <div hidden={active !== 6}><ExportLesson onComplete={markComplete} completed={completed[6]} /></div>
          </div>

          <div className="lesson-footer">
            <button className="text-button" onClick={() => openLesson(Math.max(0, active - 1))} disabled={active === 0}>이전 단계</button>
            <p><b>코치 노트</b> 숫자는 출발점입니다. 사진의 의도와 자연스러움을 마지막 기준으로 삼으세요.</p>
            {active < lessons.length - 1
              ? <button className="primary-action" onClick={goNext}>완료하고 다음 단계</button>
              : <button className="primary-action" onClick={markComplete}>전체 코스 완료</button>}
          </div>
        </section>

        <section className="reference-section">
          <div><p className="eyebrow">Trouble finder</p><h2>증상으로 바로 찾기</h2><p>보이는 문제를 고르면 먼저 확인할 도구와 순서를 알려드립니다.</p></div>
          <div className="issue-buttons" role="tablist" aria-label="사진 문제 선택">
            <button className={issue === "sky" ? "active" : ""} onClick={() => setIssue("sky")}>하늘이 하얗다</button>
            <button className={issue === "yellow" ? "active" : ""} onClick={() => setIssue("yellow")}>실내가 노랗다</button>
            <button className={issue === "noise" ? "active" : ""} onClick={() => setIssue("noise")}>야경이 거칠다</button>
          </div>
          <article className="issue-result">
            <span>{issue === "sky" ? "빛" : issue === "yellow" ? "색" : "결"}</span>
            <h3>{issue === "sky" ? "밝은 영역의 정보부터 회복" : issue === "yellow" ? "흰색 기준으로 색온도 교정" : "암부를 무리하게 밝히지 않기"}</h3>
            <ol>
              {(issue === "sky"
                ? ["클리핑 경고 확인", "하이라이트 낮추기", "필요하면 하늘 마스크"]
                : issue === "yellow"
                  ? ["중립색 물체 찾기", "색온도 낮추기", "피부색 다시 확인"]
                  : ["노출 과상승 취소", "노이즈 감소 조절", "샤프닝은 가장자리에만"]).map((step) => <li key={step}>{step}</li>)}
            </ol>
          </article>
        </section>

        <footer><strong>빛을 읽는 연습</strong><p>이유 → 불러오기 → 셀렉 → 현상 → 마스킹 → 프리셋 → 내보내기</p><button onClick={resetCourse}>진도 초기화</button><a href="#top">맨 위로 ↑</a></footer>
      </main>
    </div>
  );
}

const screenPoints = [
  { x: 70, y: 8, title: "모듈 전환", text: "라이브러리에서 고르고 현상에서 보정합니다. 상단 모듈 이름이 현재 작업 공간을 알려줍니다." },
  { x: 47, y: 43, title: "사진 작업 영역", text: "사진을 크게 보면서 노출, 색, 구도와 시선의 흐름을 판단하는 중심 공간입니다." },
  { x: 88, y: 17, title: "히스토그램", text: "왼쪽은 어두운 영역, 오른쪽은 밝은 영역입니다. 양 끝의 잘림을 먼저 확인합니다." },
  { x: 40, y: 91, title: "평가와 선택", text: "별점과 플래그로 좋은 컷을 표시합니다. 많이 찍고 빠르게 좁히는 Lightroom의 핵심입니다." },
  { x: 88, y: 50, title: "오른쪽 패널", text: "선택한 사진의 정보와 조정 도구가 모입니다. 필요한 패널만 열어 순서대로 작업합니다." },
] as const;

const classicModules = {
  library: { label: "라이브러리", role: "가져오기 · 정리 · 셀렉", description: "촬영한 사진을 카탈로그에 가져오고, 격자와 확대경에서 비교하며 별점·플래그로 보정할 사진을 고릅니다.", actions: ["가져오기", "별점·플래그", "폴더·컬렉션"], priority: "입문 필수", shortcut: "⌘⌥1" },
  develop: { label: "현상", role: "빛 · 색 · 부분 보정", description: "선택한 사진의 노출과 색을 조절하고 자르기, 마스킹, 노이즈 감소 등 실제 보정을 진행합니다.", actions: ["기본 패널", "마스킹", "전후 비교"], priority: "입문 필수", shortcut: "⌘⌥2" },
  map: { label: "지도", role: "촬영 위치 관리", description: "GPS 위치 정보가 있는 사진을 지도에서 확인하거나 사진에 촬영 위치를 지정합니다.", actions: ["지도 검색", "위치 지정", "GPS 확인"], priority: "필요할 때", shortcut: "⌘⌥3" },
  book: { label: "책", role: "포토북 편집", description: "여러 사진을 페이지에 배치해 포토북, PDF 또는 JPEG 레이아웃으로 구성합니다.", actions: ["페이지 구성", "사진 배치", "책 내보내기"], priority: "선택 기능", shortcut: "⌘⌥4" },
  slideshow: { label: "슬라이드 쇼", role: "사진 발표 · 영상", description: "선택한 사진의 순서, 전환, 음악과 제목을 구성해 화면 재생용 슬라이드 쇼를 만듭니다.", actions: ["순서", "전환", "영상·PDF"], priority: "선택 기능", shortcut: "⌘⌥5" },
  print: { label: "인쇄", role: "종이 출력 설계", description: "용지 크기와 여백, 셀 배치, 출력 선명도와 색상 관리 설정을 조정합니다.", actions: ["레이아웃", "용지·여백", "출력 설정"], priority: "인쇄할 때", shortcut: "⌘⌥6" },
  web: { label: "웹", role: "웹 갤러리 제작", description: "선택한 사진으로 브라우저에서 볼 수 있는 갤러리를 구성하고 관련 파일을 내보냅니다.", actions: ["갤러리", "템플릿", "브라우저 미리보기"], priority: "선택 기능", shortcut: "⌘⌥7" },
} as const;

const workspaceAreas = {
  library: {
    label: "라이브러리",
    summary: "사진을 찾고 비교하고 고르는 공간",
    areas: {
      left: { title: "왼쪽 패널", subtitle: "카탈로그 · 폴더 · 컬렉션", text: "사진이 실제로 저장된 폴더와 작업별 컬렉션을 찾아 이동합니다." },
      center: { title: "중앙 보기", subtitle: "격자 · 확대경 · 비교 · 통람", text: "많은 사진을 한눈에 보고, 크게 확대하거나 후보끼리 비교해 좋은 컷을 고릅니다." },
      right: { title: "오른쪽 패널", subtitle: "빠른 현상 · 키워드 · 메타데이터", text: "기본 정보와 촬영값을 확인하고 키워드를 붙이거나 간단한 일괄 조정을 합니다." },
      top: { title: "라이브러리 필터", subtitle: "텍스트 · 특성 · 메타데이터", text: "별점, 플래그, 카메라, 렌즈 같은 조건으로 필요한 사진만 빠르게 좁힙니다." },
      bottom: { title: "필름 스트립", subtitle: "현재 사진 묶음", text: "모듈을 바꿔도 현재 폴더나 컬렉션의 사진을 계속 넘겨볼 수 있습니다." },
    },
  },
  develop: {
    label: "현상",
    summary: "선택한 사진의 빛과 색을 다듬는 공간",
    areas: {
      left: { title: "왼쪽 패널", subtitle: "탐색기 · 사전 설정 · 작업 내역", text: "프리셋을 적용하고 이전 보정 단계로 돌아가며 여러 버전을 비교합니다." },
      center: { title: "중앙 작업창", subtitle: "사진 · 전후 비교 · 화면 교정", text: "사진을 크게 보면서 보정 결과, 확대 세부 묘사, Before/After를 판단합니다." },
      right: { title: "오른쪽 패널", subtitle: "히스토그램 · 기본 · 곡선 · 색 · 디테일", text: "실제 보정 도구가 모인 핵심 영역입니다. 위에서 아래로 필요한 패널만 사용합니다." },
      top: { title: "도구 스트립", subtitle: "자르기 · 제거 · 마스킹", text: "구도를 정리하고 먼지나 방해물을 지우며 특정 영역만 선택해 보정합니다." },
      bottom: { title: "필름 스트립", subtitle: "다음 사진과 동기화", text: "사진을 넘기거나 여러 장을 선택해 현재 보정값을 동기화합니다." },
    },
  },
} as const;

function WhyLesson({ onComplete, completed }: LessonProps) {
  const [point, setPoint] = useStoredState("lr-why-point", 0);
  const [visited, setVisited] = useStoredState<number[]>("lr-why-visited", [0]);
  const [scenario, setScenario] = useStoredState<"series" | "single" | "composite">("lr-why-scenario", "series");
  const [batch, setBatch] = useStoredState("lr-why-batch", false);
  const [moduleKey, setModuleKey] = useStoredState<keyof typeof classicModules>("lr-why-module", "library");
  const [moduleSeen, setModuleSeen] = useStoredState<(keyof typeof classicModules)[]>("lr-why-modules-seen", ["library"]);
  const [workspace, setWorkspace] = useStoredState<keyof typeof workspaceAreas>("lr-workspace-mode", "library");
  const [area, setArea] = useStoredState<keyof typeof workspaceAreas.library.areas>("lr-workspace-area", "center");
  const currentModule = classicModules[moduleKey];
  const currentWorkspace = workspaceAreas[workspace];
  const currentArea = currentWorkspace.areas[area];
  const selectPoint = (index: number) => {
    setPoint(index);
    setVisited((current) => current.includes(index) ? current : [...current, index]);
  };
  const selectModule = (key: keyof typeof classicModules) => {
    setModuleKey(key);
    setModuleSeen((current) => current.includes(key) ? current : [...current, key]);
  };

  return (
    <div className="intro-stack">
      <section className="why-hero">
        <div>
          <span className="tag">00 · Why Lightroom</span>
          <h2>한 장을 예쁘게 만드는 앱이 아니라<br />사진 작업 전체를 정리하는 도구입니다</h2>
          <p>가져오기, 좋은 컷 선택, 원본 보존 보정, 여러 장 동기화, 용도별 내보내기를 한 흐름으로 연결합니다.</p>
        </div>
        <div className="workflow-ribbon" aria-label="Lightroom 작업 흐름">
          {["모으기", "고르기", "다듬기", "통일하기", "내보내기"].map((item, index) => <span key={item}><b>{index + 1}</b>{item}</span>)}
        </div>
      </section>

      <section className="lesson-card module-guide">
        <div className="module-guide-head">
          <CardHeader tag="화면 지도" title="상단 탭은 작업 목적을 바꾸는 모듈입니다" note="입문자는 라이브러리에서 고르고, 현상에서 보정하는 흐름부터 익히면 됩니다." />
          <span>{moduleSeen.length}/7 확인</span>
        </div>
        <div className="lr-module-bar" role="tablist" aria-label="Lightroom Classic 모듈">
          {(Object.entries(classicModules) as [keyof typeof classicModules, (typeof classicModules)[keyof typeof classicModules]][]).map(([key, item]) => (
            <button key={key} role="tab" aria-selected={moduleKey === key} className={moduleKey === key ? "active" : ""} onClick={() => selectModule(key)}>{item.label}</button>
          ))}
        </div>
        <div className="module-detail" aria-live="polite">
          <div>
            <span className={currentModule.priority === "입문 필수" ? "essential" : ""}>{currentModule.priority}</span>
            <h3>{currentModule.label}</h3>
            <b>{currentModule.role}</b>
            <p>{currentModule.description}</p>
          </div>
          <ul>{currentModule.actions.map((action) => <li key={action}>{action}</li>)}</ul>
          <div className="module-shortcut"><small>macOS 모듈 이동</small><kbd>{currentModule.shortcut}</kbd></div>
        </div>
        <div className="core-flow">
          <span>초보 핵심 동선</span>
          <b>라이브러리</b><i>고르기 →</i><b>현상</b><i>보정 →</i><b>내보내기</b>
          <a href="https://helpx.adobe.com/kr/lightroom-classic/help/keyboard-shortcuts.html" target="_blank" rel="noreferrer">Adobe 단축키 안내 ↗</a>
        </div>
      </section>

      <section className="lesson-card anatomy-card">
        <div className="anatomy-head">
          <CardHeader tag="내부 구조" title="라이브러리와 현상은 같은 자리, 다른 역할" note="영역을 눌러 패널의 역할을 확인하세요. 실제 앱 배치를 단순화한 구조도입니다." />
          <div className="anatomy-switch">
            <button className={workspace === "library" ? "active" : ""} onClick={() => setWorkspace("library")}>라이브러리</button>
            <button className={workspace === "develop" ? "active" : ""} onClick={() => setWorkspace("develop")}>현상</button>
          </div>
        </div>
        <div className={`workspace-anatomy ${workspace}`}>
          <div className="anatomy-appbar"><span>LrC</span><b>{currentWorkspace.label}</b><small>{currentWorkspace.summary}</small></div>
          <button className={`anatomy-zone top ${area === "top" ? "active" : ""}`} onClick={() => setArea("top")}><b>{currentWorkspace.areas.top.title}</b><small>{currentWorkspace.areas.top.subtitle}</small></button>
          <button className={`anatomy-zone left ${area === "left" ? "active" : ""}`} onClick={() => setArea("left")}><b>{currentWorkspace.areas.left.title}</b><small>{currentWorkspace.areas.left.subtitle}</small></button>
          <button className={`anatomy-zone center ${area === "center" ? "active" : ""}`} onClick={() => setArea("center")}><span className="anatomy-photo" /><b>{currentWorkspace.areas.center.title}</b><small>{currentWorkspace.areas.center.subtitle}</small></button>
          <button className={`anatomy-zone right ${area === "right" ? "active" : ""}`} onClick={() => setArea("right")}><b>{currentWorkspace.areas.right.title}</b><small>{currentWorkspace.areas.right.subtitle}</small><i /><i /><i /></button>
          <button className={`anatomy-zone bottom ${area === "bottom" ? "active" : ""}`} onClick={() => setArea("bottom")}><span /><span /><span /><span /><b>{currentWorkspace.areas.bottom.title}</b></button>
        </div>
        <div className="anatomy-explainer" aria-live="polite">
          <span>{currentWorkspace.label}</span>
          <div><b>{currentArea.title}</b><small>{currentArea.subtitle}</small><p>{currentArea.text}</p></div>
        </div>
      </section>

      <div className="why-grid">
        <article className="lesson-card">
          <CardHeader tag="판단 01" title="언제 Lightroom을 쓰나요?" note="사진 수와 작업 목적이 기준입니다." />
          <div className="scenario-list">
            <button className={scenario === "series" ? "active" : ""} onClick={() => setScenario("series")}><b>RAW 사진 200장</b><small>선별하고 같은 분위기로 정리</small></button>
            <button className={scenario === "single" ? "active" : ""} onClick={() => setScenario("single")}><b>휴대폰 사진 1장</b><small>밝기와 필터만 빠르게 수정</small></button>
            <button className={scenario === "composite" ? "active" : ""} onClick={() => setScenario("composite")}><b>사진 여러 장 합성</b><small>개체를 지우고 레이어로 제작</small></button>
          </div>
          <div className="tool-answer">
            <span>추천 도구</span>
            <b>{scenario === "series" ? "Lightroom" : scenario === "single" ? "휴대폰 기본 편집기" : "Photoshop"}</b>
            <p>{scenario === "series" ? "많은 사진을 관리하고 같은 보정을 일괄 적용하기 좋습니다." : scenario === "single" ? "사진 한두 장의 단순 수정이라면 Lightroom이 꼭 필요하지 않습니다." : "픽셀 단위 수정, 합성, 텍스트 작업은 Photoshop이 더 적합합니다."}</p>
          </div>
        </article>

        <article className="lesson-card">
          <CardHeader tag="체험 02" title="한 번 조절하고, 여러 장에 적용" note="일관성과 속도가 Lightroom을 쓰는 큰 이유입니다." />
          <div className={`batch-strip ${batch ? "applied" : ""}`}>
            {[0,1,2].map((item) => <div key={item}><span style={{ backgroundPosition: `${36 + item * 15}% center` }} /><small>{batch ? "같은 톤 적용" : "촬영 원본"}</small></div>)}
          </div>
          <button className="batch-button" onClick={() => setBatch((value) => !value)}>{batch ? "원본으로 되돌리기" : "세 장에 같은 보정 적용"}</button>
          <div className="nondestructive-note"><b>원본 보존 편집</b><p>보정값만 기록하므로 언제든 원래 상태로 돌아갈 수 있습니다.</p></div>
        </article>
      </div>

      <article className="lesson-card actual-screen-card">
        <div className="actual-screen-heading">
          <CardHeader tag="실제 화면" title="Lightroom Classic에서 위치 먼저 익히기" note="번호를 눌러 실제 작업 영역의 역할을 확인하세요." />
          <span>실제 Lightroom Classic · macOS</span>
        </div>
        <div className="screen-tour">
          <img src="/lightroom-ui/library-loupe.jpg" alt="Lightroom Classic 라이브러리 작업 화면" loading="lazy" />
          {screenPoints.map((item, index) => (
            <button key={item.title} className={point === index ? "active" : ""} style={{ left: `${item.x}%`, top: `${item.y}%` }} onClick={() => selectPoint(index)} aria-label={`${index + 1}. ${item.title}`}>{index + 1}</button>
          ))}
        </div>
        <div className="screen-explainer" aria-live="polite">
          <span>{point + 1}</span>
          <div><b>{screenPoints[point].title}</b><p>{screenPoints[point].text}</p></div>
          <small>{visited.length}/5 확인</small>
        </div>
      </article>

      <div className="why-bottom">
        <div className="why-principles">
          <div><span>관리</span><b>수백 장을 한곳에서</b></div>
          <div><span>안전</span><b>원본은 그대로</b></div>
          <div><span>일관성</span><b>같은 룩을 빠르게</b></div>
          <div><span>출력</span><b>용도별 파일 생성</b></div>
        </div>
        <CompletePanel completed={completed} disabled={visited.length < 3 || !batch || !moduleSeen.includes("library") || !moduleSeen.includes("develop")} onComplete={onComplete} title="입문 준비 완료" detail={`${visited.length}/5 위치 · ${moduleSeen.length}/7 모듈 확인`} />
      </div>
    </div>
  );
}

const importSteps = [
  { title: "원본 위치", short: "어디에서", text: "왼쪽 소스 패널에서 메모리 카드나 원본 폴더를 선택합니다. 아직 파일은 이동하지 않습니다." },
  { title: "가져오기 방식", short: "어떻게", text: "메모리 카드라면 복사를 권장합니다. 추가는 현재 위치를 유지하고 카탈로그에만 등록합니다." },
  { title: "가져올 사진", short: "무엇을", text: "중앙에서 흐리거나 중복된 사진의 체크를 해제합니다. 처음에는 전체를 가져와 셀렉해도 됩니다." },
  { title: "파일 처리와 위치", short: "어디로", text: "중복 제외, 미리보기 크기와 최종 저장 폴더를 확인합니다. 카탈로그와 원본 위치는 별개입니다." },
  { title: "최종 확인", short: "안전 점검", text: "원본 위치, 복사 방식, 대상 폴더를 다시 읽은 뒤 가져오기를 시작합니다." },
] as const;

function ImportLesson({ onComplete, completed }: LessonProps) {
  const [preview, setPreview] = useStoredState<"standard" | "one" | "smart">("lr-import-preview", "one");
  const [source, setSource] = useStoredState("lr-import-source", "카메라 메모리 카드");
  const [method, setMethod] = useStoredState<"dng" | "copy" | "move" | "add">("lr-import-method", "copy");
  const [destination, setDestination] = useStoredState("lr-import-destination", "외장 SSD / Photos / 2026");
  const [duplicates, setDuplicates] = useStoredState("lr-import-duplicates", true);
  const [step, setStep] = useStoredState("lr-import-step", 0);
  const [seen, setSeen] = useStoredState<number[]>("lr-import-seen", [0]);
  const visitStep = (index: number) => {
    setStep(index);
    setSeen((current) => current.includes(index) ? current : [...current, index]);
  };
  const ready = seen.length === importSteps.length && method !== "move" && destination.length > 0;
  const methodLabel = method === "dng" ? "DNG로 복사" : method === "copy" ? "복사" : method === "move" ? "이동" : "추가";

  return (
    <div className="import-course">
      <article className="lesson-card main-card import-guide-card">
        <div className="actual-screen-heading">
          <CardHeader tag="01 · Import" title="실제 가져오기 창의 순서를 먼저 익힙니다" note="학습용 화면 재현입니다. 어떤 파일도 실제로 이동하거나 가져오지 않습니다." />
          <span>학습용 Lightroom Classic UI</span>
        </div>
        <div className="import-stepper">
          {importSteps.map((item, index) => <button key={item.title} className={step === index ? "active" : ""} onClick={() => visitStep(index)}><span>{seen.includes(index) ? "✓" : index + 1}</span><b>{item.short}</b></button>)}
        </div>

        <div className="lr-import-dialog">
          <div className="import-dialog-title"><span>LrC</span><b>사진 및 비디오 가져오기</b><small>{source} → {destination}</small></div>
          <button className={`import-source-panel ${step === 0 ? "active" : ""}`} onClick={() => visitStep(0)}>
            <strong>소스</strong>
            {["카메라 메모리 카드", "내장 SSD", "외장하드"].map((item) => <span className={source === item ? "selected" : ""} key={item}>{item === "카메라 메모리 카드" ? "▣" : "▤"} {item}</span>)}
            <small>하위 폴더 포함</small>
          </button>
          <div className={`import-methods ${step === 1 ? "active" : ""}`}>
            {([["dng","DNG로 복사"],["copy","복사"],["move","이동"],["add","추가"]] as const).map(([key,label]) => <button key={key} className={method === key ? "selected" : ""} onClick={() => { setMethod(key); visitStep(1); }}>{label}</button>)}
          </div>
          <button className={`import-preview-grid ${step === 2 ? "active" : ""}`} onClick={() => visitStep(2)} aria-label="가져올 사진 선택">
            {Array.from({ length: 8 }, (_, index) => <span key={index} style={{ backgroundPosition: `${22 + index * 11}% center` }}><i>✓</i><small>IMG_{2140 + index}.RAW</small></span>)}
          </button>
          <button className={`import-options-panel ${step === 3 ? "active" : ""}`} onClick={() => visitStep(3)}>
            <strong>파일 처리</strong>
            <span><b>미리보기</b><small>{preview === "one" ? "1:1" : preview === "smart" ? "스마트" : "표준"}</small></span>
            <span><b>중복 사진</b><small>{duplicates ? "가져오지 않음" : "허용"}</small></span>
            <strong>대상</strong>
            <span><b>저장 위치</b><small>{destination}</small></span>
            <span><b>하위 폴더</b><small>촬영 날짜별</small></span>
          </button>
          <div className="import-dialog-bottom">
            <span>8개 사진 선택됨 · {methodLabel}</span>
            <button onClick={() => visitStep(4)}>가져오기 준비</button>
          </div>
        </div>
      </article>

      <div className="import-support-grid">
        <section className="lesson-card step-coach">
          <span>STEP {step + 1}</span>
          <h3>{importSteps[step].title}</h3>
          <p>{importSteps[step].text}</p>
          <div className="step-progress"><i style={{ width: `${seen.length / importSteps.length * 100}%` }} /><small>{seen.length}/5 확인</small></div>
          {step === 1 && <div className={`method-warning ${method === "move" ? "danger" : ""}`}><b>{methodLabel}</b><p>{method === "copy" ? "메모리 카드의 원본을 유지하며 새 저장 위치에 복사합니다." : method === "add" ? "파일을 옮기지 않고 현재 위치 그대로 카탈로그에 등록합니다." : method === "dng" ? "원본을 DNG 형식으로 변환해 새 위치에 복사합니다." : "원본 위치에서 파일이 빠지므로 입문자에게 권장하지 않습니다."}</p></div>}
        </section>

        <section className="lesson-card import-settings">
          <CardHeader tag="설정" title="내 가져오기 계획" note="선택값은 이 기기에 저장됩니다." />
          <label className="field-label">원본 위치<select value={source} onChange={(event) => { setSource(event.target.value); visitStep(0); }}><option>카메라 메모리 카드</option><option>내장 SSD</option><option>외장하드</option></select></label>
          <label className="field-label">저장 위치<select value={destination} onChange={(event) => { setDestination(event.target.value); visitStep(3); }}><option>외장 SSD / Photos / 2026</option><option>내장 SSD / Pictures</option><option>기존 위치 유지</option></select></label>
          <div className="mini-options">
            <label><input type="checkbox" checked={duplicates} onChange={() => setDuplicates((value) => !value)} />중복 사진 제외</label>
            <div>{(["standard","one","smart"] as const).map((key) => <button key={key} className={preview === key ? "active" : ""} onClick={() => { setPreview(key); visitStep(3); }}>{key === "standard" ? "표준" : key === "one" ? "1:1" : "스마트"}</button>)}</div>
          </div>
        </section>

        <section className="lesson-card import-safety">
          <span>안전 원칙</span>
          <h3>카탈로그 백업과 사진 백업은 다릅니다</h3>
          <p>카탈로그 백업에는 보정 정보가 저장됩니다. 원본 사진 파일은 별도 드라이브에도 복사해야 합니다.</p>
          <div><b>원본</b><i>+</i><b>카탈로그</b><i>+</i><b>별도 백업</b></div>
        </section>

        <CompletePanel completed={completed} disabled={!ready} onComplete={onComplete} title="1단계 불러오기 완료" detail={`${source} · ${methodLabel} · ${seen.length}/5 확인`} />
      </div>
    </div>
  );
}

function SelectLesson({ onComplete, completed }: LessonProps) {
  const shots = [
    ["A01", "50% 48%", .82, "표정이 굳고 초점이 약함"], ["A02", "45% 42%", .92, "구도는 좋지만 눈을 감음"], ["A03", "58% 43%", 1.05, "표정·초점·빛이 가장 안정적"],
    ["A04", "52% 55%", .72, "하이라이트가 강하고 흔들림"], ["A05", "38% 50%", .98, "자연스러운 표정, 여백이 많음"], ["A06", "66% 47%", .88, "순간은 좋지만 수평이 기울어짐"],
  ] as const;
  const selectSteps = [
    { title: "격자로 훑기", short: "스캔", text: "G 격자 보기에서 중복, 흔들림, 눈 감은 컷을 먼저 찾습니다. 이때 완벽한 1장을 고르려 하지 마세요." },
    { title: "크게 확인", short: "확대", text: "E 확대경 보기에서 표정과 초점을 확인합니다. 썸네일이 좋아 보여도 크게 보면 결과가 달라집니다." },
    { title: "후보끼리 비교", short: "비교", text: "C 비교 보기로 두 장, N 통람 보기로 여러 장을 나란히 놓습니다. 비슷한 컷은 상대 비교가 빠릅니다." },
    { title: "평가 표시", short: "평가", text: "P는 선택, X는 제외, U는 플래그 해제입니다. 별점은 품질, 플래그는 이번 작업의 채택 여부로 나누면 덜 헷갈립니다." },
    { title: "최종 필터", short: "확정", text: "특성 필터에서 선택 플래그와 별점 3점 이상만 남깁니다. 이 묶음이 현상 단계로 넘어갑니다." },
  ] as const;
  const [selected, setSelected] = useStoredState("lr-select-shot", 2);
  const [ratings, setRatings] = useStoredState("lr-select-ratings", [0, 0, 4, 0, 0, 0]);
  const [flags, setFlags] = useStoredState<("none" | "pick" | "reject")[]>("lr-select-flags-v2", ["none", "none", "pick", "reject", "none", "none"]);
  const [filter, setFilter] = useStoredState<"all" | "picked" | "rated">("lr-select-filter", "all");
  const [view, setView] = useStoredState<"grid" | "loupe" | "compare" | "survey">("lr-select-view", "grid");
  const [step, setStep] = useStoredState("lr-select-step", 0);
  const [seen, setSeen] = useStoredState<number[]>("lr-select-seen", [0]);
  const [compareWith, setCompareWith] = useStoredState("lr-select-compare", 4);
  const pickCount = flags.filter((flag) => flag === "pick").length;
  const ratedCount = ratings.filter((rating) => rating > 0).length;
  const visible = shots.map((shot, index) => ({ shot, index })).filter(({ index }) => filter === "all" || (filter === "picked" ? flags[index] === "pick" : ratings[index] >= 3));
  const currentStep = selectSteps[step];
  const visitStep = (index: number) => {
    setStep(index);
    setSeen((current) => current.includes(index) ? current : [...current, index]);
  };
  const changeView = (nextView: typeof view) => {
    setView(nextView);
    visitStep(nextView === "grid" ? 0 : nextView === "loupe" ? 1 : 2);
  };
  const setFlag = (value: "none" | "pick" | "reject") => {
    setFlags((current) => current.map((flag, index) => index === selected ? value : flag));
    visitStep(3);
  };
  const ready = seen.length === 5 && pickCount > 0 && ratedCount >= 2 && filter !== "all";

  return (
    <div className="select-course">
      <section className="lesson-card select-guide-card">
        <CardHeader tag="02 · Select" title="많이 찍고, 기준으로 좁힙니다" note="Lightroom Classic 라이브러리의 보기·평가·필터 흐름을 그대로 연습합니다." />
        <div className="select-stepper" role="tablist" aria-label="셀렉 5단계">
          {selectSteps.map((item, index) => <button key={item.title} aria-label={`${index + 1}단계 ${item.title}`} className={step === index ? "active" : ""} onClick={() => visitStep(index)}><span>{seen.includes(index) ? "✓" : index + 1}</span><b>{item.short}</b></button>)}
        </div>
        <div className="lr-library-sim">
          <header className="library-module-bar">
            <span className="lr-logo">LrC</span><b>라이브러리</b><span>현상</span><span>지도</span><small>학습용 Lightroom Classic UI</small>
          </header>
          <aside className="library-left-panel">
            <strong>카탈로그</strong><span>모든 사진 <b>{shots.length}</b></span><span className="selected">이전 가져오기 <b>{shots.length}</b></span>
            <strong>폴더</strong><span>2026_Portrait</span><strong>컬렉션</strong><span>첫 셀렉 연습</span>
          </aside>
          <div className="library-filter-bar">
            <b>라이브러리 필터</b>
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>없음 · 전체</button>
            <button className={filter === "picked" ? "active" : ""} onClick={() => { setFilter("picked"); visitStep(4); }}>⚑ 선택 {pickCount}</button>
            <button className={filter === "rated" ? "active" : ""} onClick={() => { setFilter("rated"); visitStep(4); }}>★ 3점 이상</button>
          </div>
          <main className={`library-canvas view-${view}`}>
            {view === "loupe" ? (
              <div className="loupe-view">
                <span className="loupe-image" style={{ backgroundPosition: shots[selected][1], filter: `brightness(${shots[selected][2]}) saturate(${.78 + selected * .06})` }} />
                <p><b>{shots[selected][0]}</b>{shots[selected][3]}</p>
              </div>
            ) : view === "compare" ? (
              <div className="compare-view">
                {[selected, compareWith].map((index, position) => <button key={`${index}-${position}`} onClick={() => position === 1 && setCompareWith((compareWith + 1) % shots.length)}><span style={{ backgroundPosition: shots[index][1], filter: `brightness(${shots[index][2]})` }} /><b>{position === 0 ? "SELECT" : "CANDIDATE"} · {shots[index][0]}</b><small>{shots[index][3]}</small></button>)}
              </div>
            ) : (
              <div className={`contact-sheet ${view === "survey" ? "survey-sheet" : ""}`}>
                {visible.length ? visible.map(({ shot, index }) => (
                  <button key={shot[0]} className={`shot ${selected === index ? "active" : ""} ${flags[index] === "reject" ? "rejected" : ""}`} onClick={() => { setSelected(index); if (view === "survey") visitStep(2); }}>
                    <span className="shot-image" style={{ backgroundPosition: shot[1], filter: `brightness(${shot[2]}) saturate(${.78 + index * .06})` }} />
                    <span className="shot-meta"><b>{shot[0]}</b><small>{ratings[index] ? `${ratings[index]}★` : "미평가"}</small></span>
                    {flags[index] === "pick" && <i>⚑ 선택</i>}{flags[index] === "reject" && <i className="reject-mark">× 제외</i>}
                  </button>
                )) : <div className="empty-filter">조건에 맞는 사진이 없습니다.<button onClick={() => setFilter("all")}>전체 보기</button></div>}
              </div>
            )}
          </main>
          <aside className="library-right-panel">
            <strong>히스토그램</strong><div className="mini-histogram">{bars.slice(1,9).map((height,index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            <strong>빠른 현상</strong><span>저장된 사전 설정</span><span>화이트 밸런스</span><span>톤 조정</span>
            <strong>메타데이터</strong><small>1/500초 · f/2.8 · ISO 200</small>
          </aside>
          <div className="library-toolbar">
            <div>{([["grid","G","격자"],["loupe","E","확대경"],["compare","C","비교"],["survey","N","통람"]] as const).map(([key,shortcut,label]) => <button key={key} className={view === key ? "active" : ""} onClick={() => changeView(key)}><kbd>{shortcut}</kbd>{label}</button>)}</div>
            <span>{visible.length}장 표시 · {shots[selected][0]} 선택</span>
          </div>
          <div className="library-filmstrip">
            {shots.map((shot,index) => <button key={shot[0]} className={selected === index ? "active" : ""} onClick={() => setSelected(index)} style={{ backgroundPosition: shot[1], filter: `brightness(${shot[2]})` }} aria-label={`${shot[0]} 선택`} />)}
          </div>
        </div>
      </section>

      <div className="select-support-grid">
        <section className="lesson-card step-coach">
          <span>STEP {step + 1} / 5</span><h3>{currentStep.title}</h3><p>{currentStep.text}</p>
          <div className="step-progress"><i style={{ width: `${seen.length / 5 * 100}%` }} /><small>{seen.length}/5 확인</small></div>
        </section>
        <section className="lesson-card rating-panel">
          <CardHeader tag={shots[selected][0]} title="별점은 품질, 플래그는 결정" note={shots[selected][3]} />
          <div className="large-preview" style={{ backgroundPosition: shots[selected][1], filter: `brightness(${shots[selected][2]})` }} />
          <div className="stars" aria-label="별점 선택">
            {[1,2,3,4,5].map((star) => <button key={star} className={ratings[selected] >= star ? "on" : ""} onClick={() => { setRatings((current) => current.map((rating,index) => index === selected ? star : rating)); visitStep(3); }} aria-label={`${star}점`}>★</button>)}
          </div>
          <div className="flag-actions"><button className={flags[selected] === "pick" ? "pick" : ""} onClick={() => setFlag("pick")}><kbd>P</kbd> 선택</button><button className={flags[selected] === "reject" ? "reject" : ""} onClick={() => setFlag("reject")}><kbd>X</kbd> 제외</button><button onClick={() => setFlag("none")}><kbd>U</kbd> 해제</button></div>
        </section>
        <section className="lesson-card select-rules">
          <span>입문자 기준표</span><h3>무엇부터 볼까?</h3>
          <ol><li><b>초점</b><small>주 피사체가 선명한가</small></li><li><b>표정·순간</b><small>의도한 감정이 담겼나</small></li><li><b>빛</b><small>복구 불가능한 날림이 있나</small></li><li><b>구도</b><small>보정·크롭으로 살릴 수 있나</small></li></ol>
          <p>초점과 순간은 보정으로 만들기 어렵습니다. 밝기와 색은 그다음입니다.</p>
        </section>
        <CompletePanel completed={completed} disabled={!ready} onComplete={onComplete} title="2단계 셀렉 완료" detail={`${pickCount}장 선택 · ${ratedCount}장 평가 · ${seen.length}/5 확인`} />
      </div>
    </div>
  );
}

function DevelopLesson({ onComplete, completed }: LessonProps) {
  const [compare, setCompare] = useStoredState("lr-develop-compare", 56);
  const [exposure, setExposure] = useStoredState("lr-develop-exposure", 42);
  const [highlights, setHighlights] = useStoredState("lr-develop-highlights", -38);
  const [shadows, setShadows] = useStoredState("lr-develop-shadows", 26);
  const [checks, setChecks] = useStoredState("lr-develop-checks", [true, false, false]);
  const afterFilter = useMemo(() => `brightness(${1 + exposure / 280}) saturate(1.06) contrast(${1 + Math.abs(highlights) / 850})`, [exposure, highlights]);

  return (
    <div className="lesson-grid">
      <article className="lesson-card main-card">
        <CardHeader tag="03 · Develop" title="밝기보다 먼저 관계를 봅니다" note="기능 학습: 노출 · 하이라이트 · 그림자" />
        <PhotoCompare compare={compare} onCompare={setCompare} afterFilter={afterFilter} note="전체 노출은 조금 올리고 하이라이트는 낮춰 밝은 하늘의 결을 지킵니다." />
        <div className="adjustments">
          <Adjustment label="노출" value={exposure} display={`${exposure >= 0 ? "+" : ""}${(exposure / 100).toFixed(2)}`} onChange={setExposure} />
          <Adjustment label="하이라이트" value={highlights} display={`${highlights}`} onChange={setHighlights} />
          <Adjustment label="그림자" value={shadows} display={`+${shadows}`} onChange={setShadows} />
        </div>
      </article>
      <aside className="side-stack">
        <Histogram />
        <section className="lesson-card compact-card">
          <CardHeader tag="Check" title="현상 체크리스트" note="순서대로 확인합니다." />
          {["클리핑 확인", "전체 노출 맞추기", "전후 비교"].map((item,index) => <label className="check-line" key={item}><input type="checkbox" checked={checks[index]} onChange={() => setChecks((current) => current.map((checked,i) => i === index ? !checked : checked))}/><span>{item}</span></label>)}
        </section>
        <CompletePanel completed={completed} disabled={!checks.every(Boolean)} onComplete={onComplete} title="기본 현상 완료" detail={`노출 +${(exposure/100).toFixed(2)} · 하이라이트 ${highlights}`} />
      </aside>
    </div>
  );
}

function MaskLesson({ onComplete, completed }: LessonProps) {
  const [mask, setMask] = useStoredState<"sky" | "subject" | "radial" | "brush">("lr-mask-type", "sky");
  const [overlay, setOverlay] = useStoredState("lr-mask-overlay", 48);
  const [amount, setAmount] = useStoredState("lr-mask-amount", -24);

  return (
    <div className="lesson-grid">
      <article className="lesson-card main-card">
        <CardHeader tag="04 · Masking" title="고칠 영역을 먼저 선택합니다" note="마스킹은 사진 전체가 아닌 원하는 부분에만 보정을 적용합니다." />
        <div className={`mask-stage mask-${mask}`}>
          <div className="photo-image after-image" />
          <div className="mask-overlay" style={{ opacity: overlay / 100 }} />
          <span className="mask-label">{mask === "sky" ? "하늘" : mask === "subject" ? "피사체" : mask === "radial" ? "방사형" : "브러시"} 마스크</span>
          <div className="mask-target" />
        </div>
        <div className="adjustments">
          <Adjustment label="오버레이" value={overlay} min={0} max={100} display={`${overlay}%`} onChange={setOverlay} />
          <Adjustment label="노출 보정" value={amount} display={`${amount}`} onChange={setAmount} />
        </div>
      </article>
      <aside className="side-stack">
        <section className="lesson-card compact-card">
          <CardHeader tag="AI + 수동" title="마스크 방식" note="사진 구조에 맞는 선택법을 고릅니다." />
          <div className="mask-tools">
            {[["sky","하늘","밝은 하늘만"],["subject","피사체","주제 자동 감지"],["radial","방사형","시선 집중"],["brush","브러시","작은 부분 수정"]].map(([key,title,note]) => <ChoiceButton key={key} active={mask === key} onClick={() => setMask(key as typeof mask)} title={title} note={note} />)}
          </div>
        </section>
        <section className="lesson-card compact-card"><div className="lesson-callout"><b>겹치기 팁</b><p>하늘 마스크에서 피사체를 빼면 경계가 더 자연스럽습니다. 자동 선택 후 더하기·빼기로 다듬으세요.</p></div></section>
        <CompletePanel completed={completed} disabled={overlay === 0} onComplete={onComplete} title="마스킹 완료" detail={`${mask} · 노출 ${amount}`} />
      </aside>
    </div>
  );
}

function PresetLesson({ onComplete, completed }: LessonProps) {
  const presets = {
    clean: { title: "Clean Day", filter: "brightness(1.08) saturate(1.05) contrast(1.04)", note: "깨끗한 자연색" },
    film: { title: "Soft Film", filter: "brightness(1.03) saturate(.78) contrast(.9) sepia(.16)", note: "부드러운 필름톤" },
    night: { title: "Deep Blue", filter: "brightness(.82) saturate(.92) contrast(1.18) hue-rotate(8deg)", note: "차분한 야간톤" },
  };
  const [preset, setPreset] = useStoredState<keyof typeof presets>("lr-preset-style", "clean");
  const [name, setName] = useStoredState("lr-preset-name", "나의 첫 프리셋");
  const [settings, setSettings] = useStoredState("lr-preset-settings", [true, true, false, true]);
  const current = presets[preset];

  return (
    <div className="lesson-grid">
      <article className="lesson-card main-card">
        <CardHeader tag="05 · Preset" title="스타일은 저장하고, 노출은 다시 봅니다" note="프리셋은 완성 버튼이 아니라 반복 가능한 출발점입니다." />
        <div className="preset-preview">
          <div className="photo-image" style={{ filter: current.filter }} />
          <div><span>적용 중</span><b>{current.title}</b><small>{current.note}</small></div>
        </div>
        <div className="preset-row">
          {Object.entries(presets).map(([key,value]) => <button key={key} className={preset === key ? "active" : ""} onClick={() => setPreset(key as keyof typeof presets)}><span className={`preset-swatch ${key}`} /><b>{value.title}</b><small>{value.note}</small></button>)}
        </div>
      </article>
      <aside className="side-stack">
        <section className="lesson-card compact-card">
          <CardHeader tag="저장" title="프리셋 만들기" note="필요한 설정만 포함하세요." />
          <label className="field-label">프리셋 이름<input value={name} onChange={(event) => setName(event.target.value)} /></label>
          <div className="setting-list">{["색온도·색조","톤 곡선","노출","컬러 믹서"].map((item,index) => <label className="check-line" key={item}><input type="checkbox" checked={settings[index]} onChange={() => setSettings((current) => current.map((checked,i) => i === index ? !checked : checked))}/><span>{item}</span></label>)}</div>
        </section>
        <section className="lesson-card compact-card"><div className="lesson-callout warning"><b>노출 제외 권장</b><p>촬영마다 밝기가 다르므로 프리셋에 노출을 고정하면 일관성이 오히려 깨질 수 있습니다.</p></div></section>
        <CompletePanel completed={completed} disabled={!name.trim() || !settings.some(Boolean)} onComplete={onComplete} title="프리셋 저장" detail={`${name} · ${settings.filter(Boolean).length}개 설정`} />
      </aside>
    </div>
  );
}

function ExportLesson({ onComplete, completed }: LessonProps) {
  const profiles = {
    share: { title: "배포용", format: "JPEG", edge: 3000, quality: 92, color: "sRGB", note: "웹·SNS 공유" },
    archive: { title: "소장용", format: "JPEG", edge: 0, quality: 100, color: "sRGB", note: "최대 해상도 보관" },
    print: { title: "인쇄용", format: "TIFF", edge: 0, quality: 100, color: "Adobe RGB", note: "후속 편집·출력" },
  };
  const [profile, setProfile] = useStoredState<keyof typeof profiles>("lr-export-profile", "share");
  const [quality, setQuality] = useStoredState("lr-export-quality", 92);
  const [sharpen, setSharpen] = useStoredState("lr-export-sharpen", true);
  const current = profiles[profile];
  const estimate = Math.max(1, Math.round((current.edge || 6000) * quality / 70000));

  return (
    <div className="lesson-grid export-layout">
      <article className="lesson-card main-card">
        <CardHeader tag="06 · Export" title="용도에 맞는 파일을 만듭니다" note="원본은 그대로 보관하고 배포본과 소장본을 분리합니다." />
        <div className="export-profiles">
          {Object.entries(profiles).map(([key,value]) => <ChoiceButton key={key} active={profile === key} onClick={() => { setProfile(key as keyof typeof profiles); setQuality(value.quality); }} title={value.title} note={value.note} />)}
        </div>
        <div className="export-summary">
          <div><small>파일 형식</small><b>{current.format}</b></div><div><small>긴 가장자리</small><b>{current.edge ? `${current.edge} px` : "원본 유지"}</b></div><div><small>색 공간</small><b>{current.color}</b></div><div><small>예상 용량</small><b>약 {estimate} MB</b></div>
        </div>
        <div className="adjustments"><Adjustment label="품질" value={quality} min={60} max={100} display={`${quality}`} onChange={setQuality} /></div>
        <label className="check-line standalone"><input type="checkbox" checked={sharpen} onChange={() => setSharpen((value) => !value)} /><span>화면용 출력 선명하게 적용</span></label>
      </article>
      <aside className="side-stack">
        <section className="lesson-card delivery-card">
          <div className="file-icon">{current.format}</div><span>IMG_2026_FINAL.{current.format === "TIFF" ? "tif" : "jpg"}</span>
          <dl><div><dt>프로필</dt><dd>{current.title}</dd></div><div><dt>품질</dt><dd>{quality}</dd></div><div><dt>선명하게</dt><dd>{sharpen ? "적용" : "해제"}</dd></div></dl>
        </section>
        <CompletePanel completed={completed} disabled={quality < 60} onComplete={onComplete} title="내보내기 완료" detail={`${current.title} · ${current.format} · 품질 ${quality}`} />
      </aside>
    </div>
  );
}

function CardHeader({ tag, title, note }: { tag: string; title: string; note: string }) {
  return <header className="card-head"><div><span className="tag">{tag}</span><h2>{title}</h2><p>{note}</p></div></header>;
}

function ChoiceButton({ active, onClick, title, note }: { active: boolean; onClick: () => void; title: string; note: string }) {
  return <button className={`choice-button ${active ? "active" : ""}`} onClick={onClick}><span>{active ? "✓" : ""}</span><div><b>{title}</b><small>{note}</small></div></button>;
}

function RadioChoice({ active, onClick, title, note }: { active: boolean; onClick: () => void; title: string; note: string }) {
  return <button className={`radio-choice ${active ? "active" : ""}`} onClick={onClick}><i /><div><b>{title}</b><small>{note}</small></div></button>;
}

function CompletePanel({ completed, disabled, onComplete, title, detail }: { completed: boolean; disabled: boolean; onComplete: () => void; title: string; detail: string }) {
  return <section className={`complete-panel ${completed ? "done" : ""}`}><span>{completed ? "✓" : "→"}</span><div><b>{completed ? "완료됨" : title}</b><small>{detail}</small></div><button disabled={disabled || completed} onClick={onComplete}>{completed ? "완료" : "확정"}</button></section>;
}

function Histogram() {
  return <section className="lesson-card compact-card"><div className="panel-title"><h3>히스토그램 읽기</h3><span>밝기 분포</span></div><div className="histogram">{bars.map((height,index) => <i key={index} style={{ height: `${height}%` }} />)}</div><div className="histogram-label"><span>검정</span><span>중간톤</span><span>흰색</span></div><p className="panel-tip">중앙 정렬이 목표가 아닙니다. 촬영 의도에 맞는 분포인지 확인하세요.</p></section>;
}

function PhotoCompare({ compare, onCompare, afterFilter, note }: { compare: number; onCompare: (value: number) => void; afterFilter: string; note: string }) {
  return <div className="compare-stage"><div className="compare-layer"><div className="photo-image before-image" /></div><div className="compare-layer after" style={{ clipPath: `inset(0 ${100 - compare}% 0 0)` }}><div className="photo-image after-image" style={{ filter: afterFilter }} /></div><span className="photo-pill after-pill">AFTER</span><span className="photo-pill before-pill">BEFORE · RAW</span><span className="compare-line" style={{ left: `${compare}%` }} /><span className="compare-handle" style={{ left: `${compare}%` }}>↔</span><input className="compare-input" type="range" min="8" max="92" value={compare} onChange={(event) => onCompare(Number(event.target.value))} aria-label="보정 전후 비교" /><div className="photo-note"><b>왜 이렇게 조절하나요?</b>{note}</div><a className="photo-credit" href="https://unsplash.com/photos/EKIyHUrUHWU" target="_blank" rel="noreferrer">Photo · Adriel Kloppenburg</a></div>;
}

function Adjustment({ label, value, min = -100, max = 100, display, onChange }: { label: string; value: number; min?: number; max?: number; display: string; onChange: (value: number) => void }) {
  return <label className="adjustment"><span>{label}</span><input type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} /><b>{display}</b></label>;
}

function useStoredState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) setValue(JSON.parse(saved) as T);
    } catch {
      window.localStorage.removeItem(key);
    } finally {
      setLoaded(true);
    }
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, loaded, value]);

  return [value, setValue] as const;
}
