const folderGroups = [
  {
    name: "01_위탁",
    description: "동아리 밖에서 요청받아 촬영한 사진",
    children: ["01_동아리위탁(학생회포함)", "02_학생팀위탁(단체사진)", "03_축제", "04_스타디움", "05_OT", "99_기타위탁"],
    note: "학생 외 위탁 중 축제·스타디움·OT가 아니면 99_기타위탁에 넣습니다.",
  },
  {
    name: "02_내부활동",
    description: "동아리에서 직접 운영한 활동",
    children: ["01_렛미인감", "02_스리부룩북", "03_품평회_컨테스트", "04_증명사진"],
    note: "매년 같은 이름과 번호를 유지합니다.",
  },
  {
    name: "03_출사",
    description: "정기출사·번개출사·합동출사",
    children: [],
    note: "행사 폴더명에 날짜와 장소를 적습니다.",
  },
  {
    name: "04_기타",
    description: "위탁·내부활동·출사에 해당하지 않는 사진",
    children: [],
    note: "내부 기록이나 장비 테스트처럼 분류하기 어려운 사진만 넣습니다.",
  },
] as const;

const workSteps = [
  {
    number: "1",
    title: "컴퓨터로 원본 복사",
    text: "메모리카드의 사진을 해당 행사 폴더의 01_ORIGINAL에 복사합니다. 복사 후 파일 개수와 사진이 열리는지 확인합니다.",
  },
  {
    number: "2",
    title: "셀렉과 보정",
    text: "동아리방 컴퓨터에서 전체 원본을 보며 사진을 고릅니다. 원본을 덮어쓰지 말고 별점·플래그로 선택 여부를 표시합니다.",
  },
  {
    number: "3",
    title: "공유용 사진 만들기",
    text: "셀렉·보정한 원본에서 JPEG, sRGB, 장축 3000px, 품질 92로 새 파일을 만들어 03_EXPORT_3000에 저장합니다.",
  },
  {
    number: "4",
    title: "Google 포토에 공유",
    text: "03_EXPORT_3000의 사진만 업로드합니다. 원본 RAW 파일은 Google 포토에 올리지 않습니다.",
  },
  {
    number: "5",
    title: "NAS에 백업",
    text: "행사 폴더 전체를 NAS에 복사합니다. 가능하면 셀렉되지 않은 사진을 포함한 원본 전체를 보관하고, NAS에서 파일을 직접 열어 확인합니다.",
  },
] as const;

export default function Home() {
  return (
    <main>
      <header>
        <b>동아리 사진 정리 방법</b>
        <nav aria-label="페이지 메뉴">
          <a href="#folder">폴더 구조</a>
          <a href="#work">작업 순서</a>
          <a href="#export">내보내기</a>
        </nav>
      </header>

      <section className="intro">
        <p>사진은 아래 순서대로 정리합니다.</p>
        <strong>연도 → 학기 → 활동 분류 → 행사명</strong>
        <p>누가 작업해도 같은 위치에서 사진을 찾을 수 있도록 폴더 이름과 순서를 바꾸지 않습니다.</p>
      </section>

      <section id="folder">
        <div className="section-title">
          <span>01</span>
          <div>
            <h1>폴더 구조</h1>
            <p>연도와 학기를 먼저 선택한 다음, 아래 4개 폴더 중 하나에 넣습니다.</p>
          </div>
        </div>

        <div className="tree" aria-label="전체 폴더 구조">
          <p><b>PHOTO_ARCHIVE</b></p>
          <p className="d1">└─ <b>2026</b></p>
          <p className="d2">├─ <b>01_1학기</b></p>
          <p className="d3">├─ 01_위탁</p>
          <p className="d3">├─ 02_내부활동</p>
          <p className="d3">├─ 03_출사</p>
          <p className="d3">└─ 04_기타</p>
          <p className="d2">└─ <b>02_2학기</b> <small>같은 4개 폴더 사용</small></p>
        </div>

        <div className="group-list">
          {folderGroups.map((group) => (
            <article key={group.name}>
              <div>
                <h2>{group.name}</h2>
                <p>{group.description}</p>
              </div>
              {group.children.length > 0 && (
                <ul>{group.children.map((child) => <li key={child}>{child}</li>)}</ul>
              )}
              <small>{group.note}</small>
            </article>
          ))}
        </div>

        <div className="rule-box">
          <h2>행사 폴더 이름</h2>
          <code>MM-DD_행사명</code>
          <p>예: <b>05-18_봄축제</b></p>
          <ul>
            <li>날짜는 촬영을 시작한 날짜를 사용합니다.</li>
            <li>띄어쓰기 대신 밑줄(_)을 사용합니다.</li>
            <li>연도와 학기는 상위 폴더에 있으므로 다시 적지 않습니다.</li>
          </ul>
        </div>

        <div className="event-example">
          <p><b>완성된 행사 폴더 예시</b></p>
          <div className="full-tree" aria-label="완성된 행사 폴더 구조">
            <p>2026</p>
            <p className="e1">└─ 01_1학기</p>
            <p className="e2">└─ 01_위탁</p>
            <p className="e3">└─ 03_축제</p>
            <p className="e4">└─ <b>05-18_봄축제</b></p>
            <p className="e5">├─ <b>01_ORIGINAL</b> <small>촬영 원본 전체</small></p>
            <p className="e5">├─ <b>02_CATALOG</b> <small>Lightroom 카탈로그·XMP</small></p>
            <p className="e5">├─ <b>03_EXPORT_3000</b> <small>Google 포토 공유본</small></p>
            <p className="e5">└─ <b>README.txt</b> <small>촬영자·셀렉자·공유 링크</small></p>
          </div>
        </div>
      </section>

      <section id="work">
        <div className="section-title">
          <span>02</span>
          <div>
            <h1>실제 작업 순서</h1>
            <p>촬영이 끝날 때마다 1번부터 차례대로 진행합니다.</p>
          </div>
        </div>
        <ol className="work-list">
          {workSteps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <div><h2>{step.title}</h2><p>{step.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section id="export">
        <div className="section-title">
          <span>03</span>
          <div>
            <h1>공유용 내보내기 설정</h1>
            <p>Google 포토에는 원본이 아니라 아래 설정으로 만든 공유용 사진을 올립니다.</p>
          </div>
        </div>
        <dl className="settings">
          <div><dt>파일 형식</dt><dd>JPEG</dd></div>
          <div><dt>색상 공간</dt><dd>sRGB</dd></div>
          <div><dt>크기</dt><dd>장축 3000px</dd></div>
          <div><dt>품질</dt><dd>92</dd></div>
          <div><dt>저장 위치</dt><dd>03_EXPORT_3000</dd></div>
          <div><dt>파일 이름</dt><dd>YYYYMMDD_행사명_0001.jpg</dd></div>
        </dl>
        <div className="important">
          <b>중요</b>
          <p>“원본으로 내보내기”가 아니라, <strong>원본에서 공유용 JPEG를 새로 만든다</strong>고 안내합니다. 원본은 01_ORIGINAL과 NAS에 그대로 보관합니다.</p>
        </div>
      </section>

      <footer>이 구조를 바꾸어야 할 때는 기존 폴더 이름도 함께 정리하지 말고, 다음 학기부터 새 규칙을 적용합니다.</footer>
    </main>
  );
}
