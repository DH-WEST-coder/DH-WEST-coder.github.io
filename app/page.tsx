"use client";

import { useState } from "react";

const steps = [
  {
    number: "01",
    label: "SELECT",
    title: "로컬에서 셀렉",
    summary: "동아리방 컴퓨터에서 모든 촬영 원본을 확인하고, 배포할 사진을 고릅니다.",
    items: [
      "메모리카드의 파일을 촬영일·행사명 폴더로 복사",
      "파일 개수와 열림 여부를 확인한 뒤 셀렉 시작",
      "선택 여부는 별점·플래그로 표시하고 원본은 수정하지 않기",
    ],
    result: "결과: 전체 원본 + 셀렉 정보",
  },
  {
    number: "02",
    label: "SHARE",
    title: "온라인 배포",
    summary: "셀렉된 사진으로 공유용 JPEG 복사본을 만들어 Google 포토에 올립니다.",
    items: [
      "JPEG · sRGB · 장축 3000px · 품질 80~85",
      "원본 파일은 그대로 두고 별도 EXPORT 폴더에 생성",
      "앨범 이름과 공개 범위를 확인한 뒤 링크 공유",
    ],
    result: "결과: 가볍고 보기 좋은 공유본",
  },
  {
    number: "03",
    label: "BACKUP",
    title: "NAS에 백업",
    summary: "촬영 원본과 셀렉 정보를 NAS에 복제해 컴퓨터 고장과 실수에 대비합니다.",
    items: [
      "가능하면 셀렉본뿐 아니라 촬영 원본 전체를 백업",
      "카탈로그·XMP·프로젝트 파일도 함께 보관",
      "NAS에서 파일 개수와 일부 사진 열림 여부 재확인",
    ],
    result: "결과: 다시 찾을 수 있는 장기 보관본",
  },
] as const;

const checklist = [
  "메모리카드 → 로컬 복사가 끝났고 파일 개수가 맞다",
  "흔들림·중복을 확인하고 셀렉 표시를 완료했다",
  "원본에서 공유용 JPEG를 새로 만들었다",
  "Google 포토 앨범의 공개 범위와 링크를 확인했다",
  "NAS에 원본·셀렉 정보·카탈로그를 백업했다",
  "NAS 파일을 직접 열어 백업 상태를 검증했다",
];

export default function Home() {
  const [checked, setChecked] = useState<boolean[]>(checklist.map(() => false));
  const done = checked.filter(Boolean).length;

  const toggle = (index: number) => {
    setChecked((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value));
  };

  return (
    <main id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="사진 관리 가이드 처음으로">
          <span>PHOTO</span>
          <b>ARCHIVE</b>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#why">관리 원칙</a>
          <a href="#process">3단계 프로세스</a>
          <a href="#checklist">완료 체크</a>
        </nav>
        <a className="header-action" href="#process">프로세스 보기</a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> CLUB PHOTO SYSTEM · v1.0</p>
          <h1>사진은 찍는 순간보다<br /><em>찾아야 할 때</em> 더 중요하다.</h1>
          <p className="hero-description">
            동아리 사진을 잃지 않고, 빠르게 고르고, 가볍게 공유하기 위한
            하나의 약속. 모든 촬영은 아래 3단계를 거칩니다.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#process">3단계 시작하기 <span>↘</span></a>
            <a className="text-link" href="#export">내보내기 설정 보기 →</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="사진이 로컬, 온라인, NAS로 흐르는 구조">
          <div className="contact-sheet" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index} className={`photo-tile tile-${index + 1}`}><i>{index + 1}</i></span>
            ))}
          </div>
          <div className="flow-stamp">
            <span>ONE SHOOT</span>
            <b>3 COPIES</b>
            <small>SELECT · SHARE · BACKUP</small>
          </div>
          <p>원본은 보존하고<br />용도에 맞는 사본을 만든다.</p>
        </div>
      </section>

      <section className="manifesto" id="why">
        <div>
          <p className="section-index">00 / PRINCIPLE</p>
          <h2>왜 관리해야 하나요?</h2>
        </div>
        <div className="principle-grid">
          <article>
            <span>01</span>
            <h3>다시 찾기 위해</h3>
            <p>행사명과 날짜가 정리되어 있으면 몇 년 전 사진도 바로 찾을 수 있습니다.</p>
          </article>
          <article>
            <span>02</span>
            <h3>잃지 않기 위해</h3>
            <p>컴퓨터 한 대에만 있는 파일은 백업이 아닙니다. 고장과 실수는 예고 없이 옵니다.</p>
          </article>
          <article>
            <span>03</span>
            <h3>계속 이어가기 위해</h3>
            <p>담당자가 바뀌어도 같은 규칙을 쓰면 동아리의 기록이 개인에게 묶이지 않습니다.</p>
          </article>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading">
          <div>
            <p className="section-index light">01 / WORKFLOW</p>
            <h2>하나의 촬영,<br />세 개의 목적지</h2>
          </div>
          <p>셀렉은 판단, 온라인은 배포, NAS는 보존을 담당합니다.<br />각 저장소의 역할을 섞지 않는 것이 핵심입니다.</p>
        </div>

        <div className="step-list">
          {steps.map((step, index) => (
            <article className="step-card" key={step.number}>
              <div className="step-number">{step.number}</div>
              <div className="step-copy">
                <p>{step.label}</p>
                <h3>{step.title}</h3>
                <p className="step-summary">{step.summary}</p>
                <ul>
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="step-result">
                <span>{index === 0 ? "LOCAL PC" : index === 1 ? "GOOGLE PHOTOS" : "NAS"}</span>
                <b>{step.result}</b>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="decision-section">
        <p className="section-index">02 / DECISION</p>
        <div className="decision-grid">
          <div>
            <span className="question-mark">?</span>
            <h2>“원본으로<br />내보내기”가 맞나요?</h2>
          </div>
          <article className="answer-card">
            <span className="answer-badge">정답</span>
            <h3>원본에서 내보내되,<br />공유용 새 파일로 만드세요.</h3>
            <p>
              Google 포토 배포본은 <strong>‘원본 파일 그대로’가 아닙니다.</strong>
              셀렉·보정한 원본을 기준으로 장축 3000px JPEG를 새로 만드는 방식입니다.
              원본 RAW/JPEG는 로컬과 NAS에서 그대로 보존합니다.
            </p>
            <div className="wrong-right">
              <span><i>×</i> 원본 RAW를 Google 포토에 그대로 업로드</span>
              <span><i>✓</i> 원본에서 3000px 공유본을 생성해 업로드</span>
            </div>
          </article>
        </div>
      </section>

      <section className="export-section" id="export">
        <div className="section-heading dark-text">
          <div>
            <p className="section-index">03 / EXPORT PRESET</p>
            <h2>공유용 내보내기<br />표준 설정</h2>
          </div>
          <p>용량을 줄이면서 휴대폰과 일반 화면에서 충분히 선명한 기준입니다.<br />파일당 3MB 이하는 사진 내용에 따라 달라질 수 있어 최종 확인이 필요합니다.</p>
        </div>
        <div className="preset-panel">
          <div className="preset-name">
            <span>PRESET NAME</span>
            <b>CLUB_WEB_3000</b>
          </div>
          <dl>
            <div><dt>파일 형식</dt><dd>JPEG</dd></div>
            <div><dt>색상 공간</dt><dd>sRGB</dd></div>
            <div><dt>크기 조정</dt><dd>긴 가장자리</dd></div>
            <div className="accent"><dt>장축</dt><dd>3000 <small>px</small></dd></div>
            <div><dt>품질</dt><dd>80–85</dd></div>
            <div><dt>출력 선명하게</dt><dd>화면 / 표준</dd></div>
          </dl>
          <p><b>파일명 예시</b> 2026-07-17_행사명_001.jpg</p>
        </div>
      </section>

      <section className="storage-section">
        <div className="storage-heading">
          <p className="section-index light">04 / STORAGE RULE</p>
          <h2>폴더도 모두가<br />같은 언어로</h2>
          <p className="storage-lead">
            먼저 활동 성격으로 나누고, 그 안에서 날짜와 행사명으로 찾습니다.
            번호를 앞에 붙이면 누구의 컴퓨터에서도 같은 순서로 정렬됩니다.
          </p>
        </div>

        <div className="category-grid">
          <article>
            <span>01</span>
            <h3>위탁</h3>
            <ul>
              <li>01_학생회</li>
              <li>02_학생위탁</li>
              <li>03_축제</li>
              <li>04_스타디움</li>
              <li>05_OT</li>
              <li>99_기타위탁</li>
            </ul>
            <p><b>기타위탁</b>은 학생 외 위탁 중 축제·스타디움·OT에 속하지 않는 촬영입니다.</p>
          </article>
          <article>
            <span>02</span>
            <h3>내부활동</h3>
            <ul>
              <li>01_렛미인감</li>
              <li>02_스리부룩북</li>
              <li>03_품평회_컨테스트</li>
              <li>04_증명사진</li>
            </ul>
            <p>동아리 안에서 운영하는 고유 활동입니다. 매년 같은 명칭과 번호를 유지합니다.</p>
          </article>
          <article>
            <span>03</span>
            <h3>출사</h3>
            <ul>
              <li>정기출사</li>
              <li>번개출사</li>
              <li>합동출사</li>
            </ul>
            <p>장소보다 활동 성격을 먼저 구분하고, 실제 장소는 행사 폴더명에 적습니다.</p>
          </article>
          <article>
            <span>04</span>
            <h3>기타</h3>
            <ul>
              <li>내부 기록</li>
              <li>장비 테스트</li>
              <li>분류 대기</li>
            </ul>
            <p>위탁·프로젝트·출사 어디에도 속하지 않을 때만 사용합니다. 위탁촬영의 기타위탁과 구분합니다.</p>
          </article>
        </div>

        <div className="naming-rule">
          <div>
            <span>FOLDER HIERARCHY</span>
            <b>연도 / 학기 / 행사명</b>
            <p>1학기는 01_1학기, 2학기는 02_2학기로 고정해 정렬 순서를 유지합니다.</p>
          </div>
          <div>
            <span>EVENT FOLDER FORMAT</span>
            <b>MM-DD_행사명</b>
            <p>연도와 학기는 상위 폴더에 있으므로 반복하지 않습니다. 공백 대신 밑줄을 사용합니다.</p>
          </div>
        </div>

        <div className="folder-tree" aria-label="권장 폴더 계층 예시">
          <p><span>▾</span> <b>PHOTO_ARCHIVE</b></p>
          <p className="depth-1"><span>▾</span> <b>2026</b></p>
          <p className="depth-2"><span>▾</span> <b>01_1학기</b></p>
          <p className="depth-3"><span>▸</span> <b>01_위탁</b> <em>외부 요청 촬영</em></p>
          <p className="depth-3"><span>▸</span> <b>02_내부활동</b> <em>동아리 자체 활동</em></p>
          <p className="depth-3"><span>▸</span> <b>03_출사</b> <em>정기·번개·합동 출사</em></p>
          <p className="depth-3"><span>▸</span> <b>04_기타</b> <em>나머지 내부 기록</em></p>
          <p className="depth-2"><span>▸</span> <b>02_2학기</b></p>
        </div>

        <div className="event-folder-example">
          <p><span>행사 폴더 예시</span><b>2026 / 01_1학기 / 01_위탁 / 03_축제 / 05-18_봄축제</b></p>
          <ul>
            <li>01_ORIGINAL <em>촬영 원본 전체</em></li>
            <li>02_CATALOG <em>카탈로그 · XMP</em></li>
            <li>03_EXPORT_3000 <em>Google 포토 공유본</em></li>
            <li>README.txt <em>촬영자 · 셀렉자 · 공유 링크</em></li>
          </ul>
        </div>

        <div className="classification-note">
          <b>정리 순서</b>
          <p>연도 선택 → 1·2학기 선택 → 위탁·내부활동·출사·기타 선택 → 세부 분류 → 행사 폴더 생성</p>
        </div>
      </section>

      <section className="safety-note">
        <span>중요 원칙</span>
        <h2>셀렉되지 않은 사진도<br />최소 보존 기간을 정하세요.</h2>
        <p>
          로컬 컴퓨터에만 남겨두면 디스크 고장 시 모두 사라집니다.
          <strong>권장안은 촬영 원본 전체를 NAS에 백업</strong>하는 것입니다.
          공간이 부족하다면 비셀렉 원본의 보존 기간과 삭제 승인자를 운영 규칙에 명시하세요.
        </p>
      </section>

      <section className="checklist-section" id="checklist">
        <div className="checklist-heading">
          <div>
            <p className="section-index">05 / FINAL CHECK</p>
            <h2>촬영 작업 완료 체크</h2>
          </div>
          <div className="progress" aria-label={`${checklist.length}개 중 ${done}개 완료`}>
            <span>{done} / {checklist.length}</span>
            <div><i style={{ width: `${done / checklist.length * 100}%` }} /></div>
          </div>
        </div>
        <div className="checklist">
          {checklist.map((item, index) => (
            <button key={item} className={checked[index] ? "checked" : ""} onClick={() => toggle(index)}>
              <span>{checked[index] ? "✓" : index + 1}</span>
              <b>{item}</b>
            </button>
          ))}
        </div>
        {done === checklist.length && <p className="complete-message">작업 완료. 이제 메모리카드를 안전하게 정리해도 됩니다.</p>}
      </section>

      <footer>
        <div className="wordmark footer-mark"><span>PHOTO</span><b>ARCHIVE</b></div>
        <p>우리의 사진은 개인의 파일이 아니라<br />동아리의 시간입니다.</p>
        <a href="#top">맨 위로 ↑</a>
      </footer>
    </main>
  );
}
