"use client";

import { useMemo, useState } from "react";

type LessonProps = { onComplete: () => void; completed: boolean };

const lessons = [
  { no: "01", key: "import", title: "불러오기", note: "원본과 카탈로그 이해", time: "6분" },
  { no: "02", key: "select", title: "셀렉", note: "좋은 컷을 고르는 기준", time: "8분" },
  { no: "03", key: "develop", title: "기본 현상", note: "빛과 색을 다듬는 법", time: "12분" },
  { no: "04", key: "mask", title: "마스킹", note: "원하는 곳만 정교하게", time: "11분" },
  { no: "05", key: "preset", title: "프리셋", note: "내 스타일 저장하기", time: "7분" },
  { no: "06", key: "export", title: "내보내기", note: "용도에 맞는 최종 설정", time: "5분" },
] as const;

const bars = [12, 20, 32, 52, 77, 94, 82, 68, 50, 34, 20, 11];

export default function Home() {
  const [active, setActive] = useState(0);
  const [completed, setCompleted] = useState([false, false, false, false, false, false]);
  const lesson = lessons[active];
  const doneCount = completed.filter(Boolean).length;

  const markComplete = () => {
    setCompleted((current) => current.map((done, index) => index === active ? true : done));
  };

  const goNext = () => {
    markComplete();
    setActive((current) => Math.min(current + 1, lessons.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <aside className="sidebar" aria-label="학습 로드맵">
        <button className="brand" onClick={() => setActive(0)} aria-label="첫 단계로 이동">
          <span className="brand-mark">빛</span>
          <span><strong>빛을 읽는 연습</strong><small>Lightroom workbook</small></span>
        </button>
        <p className="nav-label">학습 로드맵</p>
        <nav className="lesson-nav">
          {lessons.map((item, index) => (
            <button
              key={item.key}
              className={`lesson-link ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
              aria-current={active === index ? "step" : undefined}
            >
              <span className="lesson-no">{completed[index] ? "✓" : item.no}</span>
              <span><strong>{item.no} {item.title}</strong><small>{item.note}</small></span>
              <em>{item.time}</em>
            </button>
          ))}
        </nav>
        <div className="side-progress">
          <span><small>전체 진도</small><b>{doneCount}/6</b></span>
          <div className="progress-track"><i style={{ width: `${doneCount / 6 * 100}%` }} /></div>
          <p>{doneCount === 6 ? "첫 보정 코스 완료." : "각 실습을 끝내면 진도가 표시됩니다."}</p>
        </div>
      </aside>

      <main id="top">
        <header className="topbar">
          <button className="mobile-brand" onClick={() => setActive(0)}>빛을 읽는 연습</button>
          <p className="breadcrumb">코스 <span>/</span> {lesson.title} <span>/</span> <b>{lesson.note}</b></p>
          <div className="top-progress"><span>{Math.round(doneCount / 6 * 100)}%</span><div className="progress-track"><i style={{ width: `${doneCount / 6 * 100}%` }} /></div></div>
          <span className="lab-badge">LAB {lesson.no}</span>
        </header>

        <section className="workspace">
          <div className="workspace-heading">
            <div>
              <p className="eyebrow">Lesson {lesson.no} · {lesson.key}</p>
              <h1>{lesson.title}</h1>
              <p>{lesson.note}. 설명을 읽고 바로 조작해 결과를 확인하세요.</p>
            </div>
            <div className={`status-chip ${completed[active] ? "done" : ""}`}>
              <span>{completed[active] ? "✓" : lesson.no}</span>
              <div><small>현재 상태</small><b>{completed[active] ? "실습 완료" : "실습 진행 중"}</b></div>
            </div>
          </div>

          <div className="module-shell">
            <div hidden={active !== 0}><ImportLesson onComplete={markComplete} completed={completed[0]} /></div>
            <div hidden={active !== 1}><SelectLesson onComplete={markComplete} completed={completed[1]} /></div>
            <div hidden={active !== 2}><DevelopLesson onComplete={markComplete} completed={completed[2]} /></div>
            <div hidden={active !== 3}><MaskLesson onComplete={markComplete} completed={completed[3]} /></div>
            <div hidden={active !== 4}><PresetLesson onComplete={markComplete} completed={completed[4]} /></div>
            <div hidden={active !== 5}><ExportLesson onComplete={markComplete} completed={completed[5]} /></div>
          </div>

          <div className="lesson-footer">
            <button className="text-button" onClick={() => setActive((current) => Math.max(0, current - 1))} disabled={active === 0}>이전 단계</button>
            <p><b>코치 노트</b> 숫자는 출발점입니다. 사진의 의도와 자연스러움을 마지막 기준으로 삼으세요.</p>
            {active < 5
              ? <button className="primary-action" onClick={goNext}>완료하고 다음 단계</button>
              : <button className="primary-action" onClick={markComplete}>전체 코스 완료</button>}
          </div>
        </section>

        <section className="reference-section">
          <div><p className="eyebrow">Quick reference</p><h2>막힐 때 바로 확인</h2></div>
          <article><span>빛</span><h3>하늘이 하얗게 날아감</h3><p>하이라이트와 흰색을 낮추고 클리핑 경고를 확인합니다.</p></article>
          <article><span>색</span><h3>실내 사진이 노랗게 보임</h3><p>색온도를 낮추고 흰색·회색 물체를 기준으로 맞춥니다.</p></article>
          <article><span>결</span><h3>야경 노이즈가 심함</h3><p>암부를 과하게 밝히지 말고 노이즈 감소와 샤프닝을 분리합니다.</p></article>
        </section>

        <footer><strong>빛을 읽는 연습</strong><p>불러오기 → 셀렉 → 현상 → 마스킹 → 프리셋 → 내보내기</p><a href="#top">맨 위로 ↑</a></footer>
      </main>
    </div>
  );
}

function ImportLesson({ onComplete, completed }: LessonProps) {
  const [mode, setMode] = useState<"classic" | "cloud">("classic");
  const [preview, setPreview] = useState<"standard" | "one" | "smart">("one");
  const [source, setSource] = useState("카메라 메모리 카드");
  const ready = source.length > 0 && preview.length > 0;

  return (
    <div className="lesson-grid">
      <article className="lesson-card main-card">
        <CardHeader tag="01 · Import" title="가져오기 전에 보관 방식을 먼저 정합니다" note="원본 파일은 이동하거나 덮어쓰지 않습니다." />
        <div className="choice-row two">
          <ChoiceButton active={mode === "classic"} onClick={() => setMode("classic")} title="Lightroom Classic" note="로컬 SSD·외장하드 중심" />
          <ChoiceButton active={mode === "cloud"} onClick={() => setMode("cloud")} title="Lightroom" note="클라우드 동기화 중심" />
        </div>
        <div className="import-map">
          <div><span>1</span><b>{source}</b><small>원본 위치</small></div><i>→</i>
          <div><span>2</span><b>{mode === "classic" ? "카탈로그" : "클라우드"}</b><small>보정 정보</small></div><i>→</i>
          <div><span>3</span><b>원본 보존</b><small>비파괴 편집</small></div>
        </div>
        <label className="field-label">사진 위치
          <select value={source} onChange={(event) => setSource(event.target.value)}>
            <option>카메라 메모리 카드</option><option>내장 SSD</option><option>외장하드</option>
          </select>
        </label>
        <div className="lesson-callout"><b>카탈로그란?</b><p>원본을 수정하지 않고 보정값과 미리보기만 별도로 기록하는 Lightroom Classic의 작업 파일입니다.</p></div>
      </article>
      <aside className="side-stack">
        <section className="lesson-card">
          <CardHeader tag="Preview" title="미리보기 선택" note="셀렉 속도와 저장 공간이 달라집니다." />
          <div className="radio-stack">
            <RadioChoice active={preview === "standard"} onClick={() => setPreview("standard")} title="표준" note="빠른 가져오기, 확대 시 생성" />
            <RadioChoice active={preview === "one"} onClick={() => setPreview("one")} title="1:1 추천" note="초점 확인이 빠름" />
            <RadioChoice active={preview === "smart"} onClick={() => setPreview("smart")} title="스마트" note="원본 없이도 보정 가능" />
          </div>
        </section>
        <CompletePanel completed={completed} disabled={!ready} onComplete={onComplete} title="가져오기 설정 완료" detail={`${mode === "classic" ? "Classic" : "Cloud"} · ${preview === "one" ? "1:1" : preview === "smart" ? "스마트" : "표준"} 미리보기`} />
      </aside>
    </div>
  );
}

function SelectLesson({ onComplete, completed }: LessonProps) {
  const shots = [
    ["A01", "50% 48%", .82], ["A02", "45% 42%", .92], ["A03", "58% 43%", 1.05],
    ["A04", "52% 55%", .72], ["A05", "38% 50%", .98], ["A06", "66% 47%", .88],
  ] as const;
  const [selected, setSelected] = useState(2);
  const [ratings, setRatings] = useState([0, 0, 4, 0, 0, 0]);
  const [flags, setFlags] = useState([false, false, true, false, false, false]);
  const [filter, setFilter] = useState<"all" | "picked">("all");
  const visible = shots.map((shot, index) => ({ shot, index })).filter(({ index }) => filter === "all" || flags[index]);

  return (
    <div className="lesson-grid select-layout">
      <article className="lesson-card main-card">
        <CardHeader tag="02 · Select" title="좋은 컷은 크게 보고, 빠르게 표시합니다" note="G는 격자, E는 확대경. 별점과 플래그를 함께 씁니다." />
        <div className="toolbar">
          <div><button className={filter === "all" ? "selected" : ""} onClick={() => setFilter("all")}>전체 {shots.length}</button><button className={filter === "picked" ? "selected" : ""} onClick={() => setFilter("picked")}>선택 {flags.filter(Boolean).length}</button></div>
          <span>선택 컷 <b>{shots[selected][0]}</b></span>
        </div>
        <div className="contact-sheet">
          {visible.map(({ shot, index }) => (
            <button key={shot[0]} className={`shot ${selected === index ? "active" : ""}`} onClick={() => setSelected(index)}>
              <span className="shot-image" style={{ backgroundPosition: shot[1], filter: `brightness(${shot[2]}) saturate(${.78 + index * .06})` }} />
              <span className="shot-meta"><b>{shot[0]}</b><small>{ratings[index] ? `${ratings[index]}★` : "미평가"}</small></span>
              {flags[index] && <i>선택</i>}
            </button>
          ))}
        </div>
      </article>
      <aside className="side-stack">
        <section className="lesson-card rating-panel">
          <CardHeader tag={shots[selected][0]} title="현재 사진 평가" note="별점 3점 이상을 보정 후보로 권장합니다." />
          <div className="large-preview" style={{ backgroundPosition: shots[selected][1], filter: `brightness(${shots[selected][2]})` }} />
          <div className="stars" aria-label="별점 선택">
            {[1,2,3,4,5].map((star) => <button key={star} className={ratings[selected] >= star ? "on" : ""} onClick={() => setRatings((current) => current.map((rating,index) => index === selected ? star : rating))} aria-label={`${star}점`}>★</button>)}
          </div>
          <button className={`flag-button ${flags[selected] ? "on" : ""}`} onClick={() => setFlags((current) => current.map((flag,index) => index === selected ? !flag : flag))}>{flags[selected] ? "✓ 선택됨" : "P · 선택 플래그"}</button>
        </section>
        <CompletePanel completed={completed} disabled={!flags.some(Boolean)} onComplete={onComplete} title="셀렉 완료" detail={`${flags.filter(Boolean).length}장 선택 · 최고 ${Math.max(...ratings)}점`} />
      </aside>
    </div>
  );
}

function DevelopLesson({ onComplete, completed }: LessonProps) {
  const [compare, setCompare] = useState(56);
  const [exposure, setExposure] = useState(42);
  const [highlights, setHighlights] = useState(-38);
  const [shadows, setShadows] = useState(26);
  const [checks, setChecks] = useState([true, false, false]);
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
  const [mask, setMask] = useState<"sky" | "subject" | "radial" | "brush">("sky");
  const [overlay, setOverlay] = useState(48);
  const [amount, setAmount] = useState(-24);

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
  const [preset, setPreset] = useState<keyof typeof presets>("clean");
  const [name, setName] = useState("나의 첫 프리셋");
  const [settings, setSettings] = useState([true, true, false, true]);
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
  const [profile, setProfile] = useState<keyof typeof profiles>("share");
  const [quality, setQuality] = useState(92);
  const [sharpen, setSharpen] = useState(true);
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
