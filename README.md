# 은하수 촬영·후처리 가이드

카메라와 고정 삼각대로 시작하는 한국어 오프라인 은하수 촬영·스택·후처리 자료입니다.

## 수정 위치

- 본문·스타일: `docs/index.html`
- 게시글 기반 로컬 이미지: `docs/assets/milkyway/`
- 외부 설명 이미지와 라이선스: `docs/assets/external/`
- macOS 실행기: `src/main.py`

이미지는 HTML의 `assets/milkyway/...` 상대 경로를 사용합니다. 새 이미지를 추가할 때는 설명이 있는 `alt` 속성과 출처 캡션을 함께 넣습니다.

계산실과 검색·이미지 확대·전후 비교는 `docs/index.html` 맨 아래의 인라인 JavaScript에 있습니다. 외부 API나 CDN을 사용하지 않아 인터넷 없이 작동합니다. 계산식과 입력 UI를 수정할 때는 `tests/test_milkyway.py`도 함께 확인합니다.

## 문서 편집 구조

- CSS 색·본문 폭·모서리 값: `<style>` 최상단의 `:root` 변수
- 촬영 이론과 계획: `PART 1`~`PART 5` 주석 사이
- 프로그램별 후처리: `PART 6`~`PART 10` 주석 사이
- 문제 해결·용어·현장 요약: `PART 11`~`PART 13` 주석 사이
- 정밀 NPF: `npfExact`, RN20: `rnMinimum`, 촬영량: `goodFrames` 계산식

새 설명은 가능하면 `왜 필요한가 → 입력 → 단계 → 정상 결과 → 실패 신호 → 다음 파일` 순서를 유지합니다. 프로그램 화면이 바뀌면 문서 개정일과 해당 단계 캡션도 함께 갱신합니다.

## 실행·검증

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements-dev.txt
python -m unittest discover -s tests
open docs/index.html
```

검증 항목은 필수 장·프로그램 명칭, 정밀 NPF/RN20/촬영량 계산기, 오프라인 이미지, 대체 텍스트, 내부 링크, 중복 ID, 번들 실행기입니다.

## 이미지 다시 받기

사용자가 제공한 원문 게시글에서 본문 이미지를 다시 받습니다. 기존 파일은 건너뜁니다.

```bash
./scripts/fetch_source_images.sh
```

## macOS 앱 빌드

```bash
source .venv/bin/activate
MILKY_PYI_CONFIG="$PWD/.pyinstaller"
PYINSTALLER_CONFIG_DIR="$MILKY_PYI_CONFIG" python -m PyInstaller --noconfirm --clean --windowed \
  --name "MilkyWayGuide" \
  --osx-bundle-identifier "com.dhwest.milkywayguide" \
  --specpath "$MILKY_PYI_CONFIG" \
  --workpath "$MILKY_PYI_CONFIG/build" \
  --add-data "$PWD/docs/index.html:docs" \
  --add-data "$PWD/docs/assets:docs/assets" \
  src/main.py
open -n dist/MilkyWayGuide.app
```

`dist/MilkyWayGuide.app`은 번들에 포함된 HTML을 기본 브라우저에서 엽니다. RAW 원본과 중간 TIFF는 가이드의 권장 폴더에 별도 보관하고 덮어쓰지 않습니다.
