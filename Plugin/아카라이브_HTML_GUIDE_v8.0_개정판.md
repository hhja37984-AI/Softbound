# 아카라이브 HTML 가이드 v8.0 개정판

<a id="ch01"></a>
## 01. 가이드 소개와 사용 대상

**게시글 제작과 검수 · Froala 편집기 기준 · 독립 배포판**  
HTML을 직접 작성하거나 AI에 원고와 함께 제공하는 제작 지침이다. 기본 출력 언어는 한국어다. 한국어 빠른 시작과 실전 예제, 영문 제작 규격, 실험 기록을 한 문서에 담았다. 예시 인물과 작품은 설명용이다.

**AI에 맡길 때**는 [요청 예시](#ch02)에서 한 가지를 골라 원고와 함께 보낸다. **직접 작성할 때**는 [빠른 시작](#ch03)에서 기본 규칙을 읽고 [목적별 표](#find)에서 필요한 예제를 찾는다. 기존 글이 깨졌다면 [저장 단계별 대조](#sec-12-4-1)부터 확인한다.

더한 곳은 **[증보]** 로 표시했다. 판마다 바뀐 내용은 [부록 A](#cha)에 있다.

<a id="contents"></a>
### 목차

| 단계 | 바로가기 |
|---|---|
| 시작 | [01 소개](#ch01) · [02 AI 사용법](#ch02) · [03 빠른 시작과 목적별 찾기](#ch03) |
| 규칙 | [04 핵심 규칙](#ch04) · [05 AI 작업과 출력](#ch05) · [06 편집기 제약](#ch06) |
| 준비와 설계 | [07 콘텐츠와 제작 절차](#ch07) · [08 디자인 설계](#ch08) · [09 디자인 유형과 기본 골격](#ch09) |
| 구현과 마무리 | [10 색상·서체·모바일](#ch10) · [11 구성 요소와 특수 효과](#ch11) · [12 검수와 오류 해결](#ch12) |
| 부록 | [A 실험 근거와 변경 기록](#cha) |

**번호 읽는 법** · 번호는 앞에서부터 순서대로 붙였다. `11-3절`은 11장의 세 번째 절이다.

---

<a id="ch02"></a>
## 02. AI 사용법과 복사용 요청 예시

1. 이 가이드 파일과 게시할 원고를 AI에 첨부한다. 이미지, 링크, 파일명, 버전이 있다면 함께 제공한다. 참고용 메모는 게시할 문구와 구분한다.
2. 아래 예시 중 하나를 골라 요청한다. 원하는 분위기나 반드시 유지할 문구가 있다면 덧붙인다.
3. 완성된 본문은 [붙여넣기 전 정리](#sec-7-3-3)를 거쳐 편집기의 HTML 모드에 넣는다. 저장 후 [실제 게시 화면](#sec-12-4)에서 확인한다.

### 처음 부탁할 때 **[증보]**

꾸밈이나 효과를 먼저 지정하지 않는다. 봇이나 프로그램이 어떤 것인지부터 생각하게 하면 자료에 맞는 디자인이 나온다. 아래 셋 중 하나를 고른다.

```text
이 자료로 봇의 컨셉에 맞춘 소개글 만들어줘.
```

```text
시안부터 3개 보여줘.
```

```text
먼저 이 봇 또는 프로그램에 어울리는 컨셉이나 구성을 고민하고,
디자인으로 기능을 한눈에 보여줄 수 있는지 심사숙고해서 제작해줘.
```

### 조금씩 좁혀 가기 **[증보]**

첫 결과를 본 뒤 한 번에 한 가지씩 부탁한다. 앞에서 정한 컨셉은 유지하고 봇의 개성을 하나씩 더한다.

| 순서 | 정할 것 | 요청 예시 |
|---|---|---|
| 1 | 컨셉 | 이 봇을 처음 보는 사람이 한 문장으로 설명한다면 뭐라고 할지 먼저 정하고, 거기에 맞는 컨셉을 골라줘. |
| 2 | 첫 화면 | 이 봇의 매력이 가장 잘 보이는 장면이나 대사를 하나 골라 첫 화면에 보여줘. |
| 3 | 순서 | 아래로 내려갈수록 이 캐릭터를 더 알게 되는 순서로 구역을 다시 짜줘. |
| 4 | 말투 | 소개 문장을 이 봇에 어울리는 말투로 고쳐줘. 없는 단어는 만들지 마. |
| 5 | 장치 | 눌러 보는 장치를 넣는다면 이 봇의 어떤 점을 보여 주는 장치인지 먼저 말해줘. |

완성본을 받을 때는 아래 문장을 덧붙인다.

```text
제공한 문구와 링크는 그대로 유지해줘. 게시할 때 꼭 필요한 자료가 빠졌다면 먼저 알려줘.
완성본은 HTML 모드에 바로 붙여넣을 수 있게 본문 HTML만 출력해줘.
```

### 디자인을 직접 고르기

```text
첨부한 가이드와 원고를 바탕으로 서로 다른 디자인 후보 3개를 글로 보여줘.
각 후보의 첫 화면, 정보 배치, 주요 색상과 이 원고에 어울리는 이유를 알려줘.
내가 고른 뒤에 본문 HTML을 작성해줘.
```

실제 배치를 보고 고르려면 첫 문장 끝을 ‘서로 다른 HTML 시안 3개를 보여줘’로 바꾼다.

### 기존 HTML의 일부만 수정하기

아래 대괄호 안에 실제로 바꿀 부분을 적고 기존 HTML을 함께 보낸다.

```text
첨부한 가이드를 기준으로 기존 HTML에서 [수정할 부분과 원하는 결과]만 고쳐줘.
다른 구역의 문구, 디자인, 링크와 동작은 유지해줘.
수정한 HTML과 변경 요약을 구분해서 보여줘.
```

표시 오류를 고칠 때는 기기, 앱 또는 웹, 화면 테마, 문제가 처음 보인 시점을 함께 적는다. 진단만 필요하면 “HTML을 고치지 말고 원인과 확인 방법만 알려줘”라고 요청한다.

### 움직이는 표지에 재생 버튼이 뜰 때

같은 글의 HTML 모드에서 표지 그림이 든 구역을 복사해 아래 요청과 함께 보낸다. 그림이 여러 장이면 위치나 앞뒤 문구로 표지를 지정한다.

```text
11-6-5절의 배경 방식을 써서 첫 번째 정사각형 WebP 표지만 바꿔줘.
같은 글의 표지 src 전체를 사용하고 원본 img는 크기를 0으로 줄여 남겨줘.
제목, 나머지 그림과 링크는 유지하고 내가 보낸 구역 전체를 붙여넣기용 HTML로 돌려줘.
```

### 가로 사진을 정사각형 안에 넣을 때

같은 글에 올린 사진의 HTML과 사진을 넣을 위치를 함께 보낸다. 원본 전체를 보여 줄지, 일부를 잘라 빈틈없이 채울지 먼저 정한다.

```text
첫 번째 16:9 사진만 11-1-5-5절의 정사각형 액자 가운데에 넣어줘.
사진을 늘이거나 자르지 말고 위아래 여백은 같게 해줘. 액자 안쪽 폭은 160px로 해줘.
기존 사진 주소와 설명, 나머지 구역은 유지하고 수정한 구역의 HTML만 돌려줘.
```

---

<a id="ch03"></a>
## 03. 30초 빠른 시작

**처음 직접 써 보기** · [10-1-7-1절](#sec-10-1-7-1)의 **① 테마색 상속** 예제를 복사한다. ‘창가에서 두 번째 자리에 앉았다.’를 원하는 문장으로 바꾸고, HTML 모드에 넣어 저장한다. 밝은 테마와 어두운 테마에서 같은 문장이 읽히는지 확인한다.

### 제작 전 핵심 규칙

1. **게시글 본문만 만든다.** 인라인 `style`을 기본으로 삼고, 작성자가 직접 넣는 사이트 클래스는 [6-10절](#sec-6-10)의 `span` 조합에 한해 사용한다. 편집기가 붙인 이미지·영상 클래스는 유지한다. 스크립트·이벤트 속성·외부 CSS·ZWJ 문자는 제외한다.
2. **기본은 한 열이다.** 짧은 두 항목을 한 줄에 놓을 때는 [11-1-1절](#sec-11-1-1)의 `inline-flex`를 쓴다. 좁아지면 쌓이는 카드는 [10-2-2절](#sec-10-2-2)을 참고한다. 접기 제목은 테마색을 유지한다([11-1-2절](#sec-11-1-2)).
3. **바탕에 맞춰 글자색을 고른다.** 일반 글은 사이트 글자색을 물려받는다. 밝은 종이를 고정할 때는 [10-1-7-1절](#sec-10-1-7-1)의 3차 A4처럼 투명 글자에 이동과 흐림이 없는 그림자를 넣는다. 배경을 글자 모양으로 자르는 단축형은 9차 PC 다크에서 흐려졌다([10-1-7-2절](#sec-10-1-7-2)).
4. **선택과 복사를 구분한다.** `span.user-select-all`의 PC 선택 사례는 [6-8절](#sec-6-8)에 있다. PC에서는 선택 후 Ctrl+C, 모바일에서는 길게 눌러 선택 후 복사한다. 붙여넣은 평문을 확인한다.
5. **HTML 모드에 본문만 붙여넣는다.** 코드 울타리는 뺀다. 원문을 보관하고, 저장 후 앱과 웹의 라이트·다크 읽기 화면, 다시 연 수정 화면을 구분해 확인한다.

<a id="find"></a>
### 만들려는 것부터 찾기

처음이라면 [04장](#sec-ch04)과 [06장](#sec-ch06)부터 읽는다. 예제의 `{URL}`, `{BG}` 같은 값은 실제 주소·색상으로 바꾼다. 코드 블록 안의 HTML만 편집기에 넣는다.

| 목적 | 먼저 읽을 곳 | 효과가 깨질 때 |
|---|---|---|
| 새 글 한 편 만들기 | [04장](#sec-ch04), [05장](#sec-ch05), [06장](#sec-ch06) → [7-1절](#sec-7-1), [7-2절](#sec-7-2), [7-3절](#sec-7-3) → [12장](#sec-ch12) | 글 유형별 항목과 원고를 대조하고 누락된 정보부터 확인 |
| **[증보]** 봇에 맞는 컨셉과 말투 정하기 | [요청 예시](#ch02) → [5-13절](#sec-5-13), [5-14절](#sec-5-14) | 이름을 가리고 읽어도 어떤 봇인지 짐작되는지 확인 |
| 기존 글의 버튼이나 이미지만 수정 | [04장](#sec-ch04), [06장](#sec-ch06) → [11-1-6절](#sec-11-1-6) 또는 [11-1-5절](#sec-11-1-5) → [12-1절](#sec-12-1) | 원본과 바꾼 부분을 비교하고 해당 구역만 다시 점검 |
| 노트 한 번에 선택·선택한 문단만 복사 | [6-8절](#sec-6-8), [11-1-8절](#sec-11-1-8), [11-13절](#sec-11-13) | 한 문단씩 직접 선택하고 평문 대조 |
| 접기·너비에 따라 복사 내용 바꾸기 | [11-13절](#sec-11-13), [10-2-3절](#sec-10-2-3) | 중첩을 풀고 서로 독립된 문단 사용 |
| 위치 고정·스크롤·애니메이션 | [6-10절](#sec-6-10), [11-14절](#sec-11-14) | 움직임을 빼도 읽히는 정적인 안내 유지 |
| **[증보]** 켜고 끄는 스위치·문 열기·단계별 화면·누를 때 한 번 재생 | [11-15절](#sec-11-15) | 장치 밖에 같은 정보를 글자로 두고, 그림을 배경으로 넣었는지 확인 |
| **[증보]** 아이콘·표정처럼 작은 그림을 여러 개 쓰기 | [11-16-4절](#sec-11-16-4) | 칸 크기가 모두 같은지, 위치 퍼센트가 칸 번호와 맞는지 확인 |
| **[증보]** 원본 그림을 아치·원형으로 보여 주기, 버튼 아이콘 | [11-16절](#sec-11-16) · [11-1-5-5절](#sec-11-1-5-5) | 높이를 준 곳과 보관용 이미지를 확인 |
| 인물 소개·선택형 카드 | [11-12절](#sec-11-12), [10-2-2절](#sec-10-2-2) | 카드를 한 열로 쌓고 요약에 이름 표시 |
| 표지·사진·이미지 없는 그림 | [6-7절](#sec-6-7), [11-6절](#sec-11-6), [11-7절](#sec-11-7) | 제목과 핵심 정보를 텍스트로 유지 |
| 사진 크기·비율·둥근 액자 | [입력 방식과 폭](#sec-11-1-5-4) → [액자와 사진](#sec-11-1-5-5) | [고정 높이와 기기 차이](#sec-a-31) · [정사각형 비교](#sec-a-32) |
| 삽화 설명·썸네일 접기 | [사진과 설명](#sec-11-1-5-6) · [접기 제목](#sec-11-1-2) | 사진 확대와 제목 열림을 각각 확인 |
| 사진·카드 전체를 눌러 이동 | [링크 영역](#sec-11-1-6-1) · [링크 점검](#sec-10-2-6) | [사진·제목·빈칸 대조](#sec-a-30) |
| 직접 올린 MP4와 반복 재생 | [영상 넣기](#sec-11-1-5-7) | [외부 주소](#sec-a-29) · [직접 업로드](#sec-a-30) |
| 움직이는 WebP 표지·투명 장식 | [방식 선택과 코드](#sec-11-6-5) · [같은 글의 이미지 주소](#sec-6-7) | [재생 버튼·흰 배경·반복 비교](#sec-a-28) |
| 한글 줄바꿈·길이 계산 | [6-9절](#sec-6-9), [10-1-9절](#sec-10-1-9), [10-2-2절](#sec-10-2-2) | 폭을 단순화하고 긴 문자열을 별도 점검 |
| 접기·강조·병합 표 | [11-8절](#sec-11-8), [11-9절](#sec-11-9) | 순서가 보이는 제목과 행별 텍스트로 대체 |
| 색 필터·좌표·조합형 퍼즐 | [11-10절](#sec-11-10) → [11-11절](#sec-11-11) → [11-12절](#sec-11-12) | 장치 밖에 단서와 수동 대조표 제공 |
| 밝은 바탕에서 글자가 사라짐 | [10-1-7-1절](#sec-10-1-7-1), [10-1-7-2절](#sec-10-1-7-2), [부록 A-26절](#sec-a-26) | 테마색 상속 또는 고정 종이와 그림자 조합 선택 |
| 앱에서는 선명한데 PC에서 강조색이 사라짐 | [10-1-7-2절](#sec-10-1-7-2), [부록 A-25절](#sec-a-25), [부록 A-26절](#sec-a-26) | `background:… text` 사용 여부 확인. 선택을 풀고 색표와 비교 |
| 이미지가 글자 대신 직사각형으로 보임 | [10-1-7-2절](#sec-10-1-7-2), [부록 A-24절](#sec-a-24) | 장식 제목을 일반 글자로 복원. 이미지와 제목을 분리 |
| 앱에서만 오른쪽 칸이 내려감 | [11-1-1절](#sec-11-1-1), [10-2-4절](#sec-10-2-4), [부록 A-21절](#sec-a-21) | `inline-flex`로 전환하거나 부모와 자식의 글자 크기 점검 |
| 접기 화살표가 사라짐 | [11-1-2절](#sec-11-1-2), [부록 A-22절](#sec-a-22) D | 접기 제목과 상위 요소의 투명 글자색 확인 |
| 등록 실패·저장 후 변화 | [12-6절](#sec-12-6), [12-4-1절](#sec-12-4-1) | 원문과 저장본을 비교해 원인이 되는 부분만 분리 |

<a id="evidence"></a>
### 근거를 읽는 법

- **재편집 보존**은 글을 저장하고 편집기를 다시 열었을 때 그 구문이 남았다는 뜻이다. 변환이 일어난 시점은 중간 자료로 판단한다.
- **게시 화면**은 실제 글에서 보인 동작, **복사 보고**는 시험자가 확인한 붙여넣기 결과, **로컬**은 별도 브라우저에서의 재현이다. 선택된 영역의 색만으로 클립보드 내용을 판정하지 않는다.
- 새 기록과 기존 규칙이 다르면 **같은 태그·속성·값·구조와 같은 검사 단계**에 한해 구체적인 기록을 적용한다. 나머지는 04장과 06장의 보수적 기본값을 유지한다.
- 6-6절의 근거 등급과 검사 단계를 함께 읽는다. `AR70`은 v7.0의 서식·배치 시험(부록 A-6–A-14절), `AR71`은 v7.1의 클래스·상호작용 시험(부록 A-15–A-18절)이다. `AR72`는 v7.2의 모바일 테마·배치·접기 시험(부록 A-20–A-22절)이다. 회차 번호는 판마다 독립적이다. `AR73`은 나비 정원 시험지에 인쇄된 06–09 번호를 유지한다. 각 표의 회차와 항목을 함께 읽는다.
- [AR75-01](#sec-a-28)은 **같은 WebP의 세 가지 배치**를 비교한다. 재생 막대는 화면에서 확인할 수 있다. 파일 형식과 자동 재생 여부는 각각 별도 근거가 필요하다.
- AR76은 [필름 현상소](#sec-a-29) → [청사진](#sec-a-30) → [인쇄소 교정지](#sec-a-31) → [사진 전시실](#sec-a-32) 순이다. 번호가 같은 칸도 시험마다 입력이 다르다. 예를 들어 인쇄소 D2는 사진의 바깥 여백, 전시실 D2는 정사각형 액자다.

---

<a id="ch04"></a>
## 04. 핵심 필수 규칙

글을 만들기 전에 아래 14개 항목을 확인한다. [06장](#sec-ch06)의 기본 제약과 예외를 함께 읽고, 작업 종류에 따라 마지막 표에서 필요한 절을 고른다.

<a id="sec-ch04"></a>
### 먼저 읽을 핵심 규칙 · Core Card — Read This First

These are conservative production defaults. Check the scope of each exception before adapting an example. Follow Section 12-4-1 to distinguish returned markup from reader-visible behavior.

**Survival (MUST)**

1. Use inline styling by default. For author-added classes, apply only the scoped site classes on `span` in Sections 6-10, 11-13–11-14 and 10-2-3. Classes rely on the host stylesheet. Do not supply custom stylesheets, scripts or events. Keep inline layout, interaction and effect restrictions in Section 6-1. For `url()` follow Section 6-7, including the same-post image and exact address.
2. Exclude U+200D (ZWJ) from the post, including character references. One joined emoji caused a registration failure [EV-ARCA-ZWJ-005]. Prefer text or a single code point.
3. For visible images, start with `style="max-width:100%;border:0;"` outside table cells and `display:table` wrappers. Default file width is up to about 860px. The fixed-width `span` in Section 11-1-5-3 allows a 2× export (viewer-pass). Normal-mode paste can lose width, height, display and margin. For direct HTML input use [11-1-5-4](#sec-11-1-5-4) for width and [11-1-5-5](#sec-11-1-5-5) for framing. Preserve source addresses and editor-generated media classes and put essential descriptions in visible text. Keep the source for backgrounds separately (Section 6-7). See Section 11-6-5 for animated WebP and Section 11-1-5-7 for MP4.
4. CTA: use an `<a>` with the supplied URL in `href`. Put background, padding, radius and label `color` on a nested `inline-block` `span`. Do not rely on the anchor retaining its own style. For a linked card, place the entire styled `div` inside one link (Section 11-1-6-1).
5. Tables only for genuinely multi-column content, with `border:0` on `table`, every `tr`, and every `td` that should show no line. Single-column stacks are sibling `div`s.
6. Use `&nbsp;` for empty decorative shapes outside copy targets. Inside a copy target use the background for decoration. Invisible spacing can reach the clipboard (Section 11-13).

**Theme and mobile layout (MUST)** — Sections 11-1-1, 11-1-2, 10-1-7-1 and 10-2-4

7. Inherit site text on ordinary notes and controls. Use `background:rgba(128,128,128,0.10)` for a subtle tint. Keep these elements outside fixed paper and transparent-text ancestors.
8. For fixed light paper with dark ink use Test 03 A4, e.g. `background:linear-gradient(#fff,#fff);color:transparent;text-shadow:0 0 0 #202020;background-color:rgba(0,0,0,0.004);`. Keep the last declaration after the background shorthand. The old background adjustment alone failed in app dark mode.
9. Limit A4 to text on a light surface. Preserve native markers by keeping `summary` in theme colors. Keep essential controls readable without shadows. Use explicit colors for rules inside A4. Check both themes in the app and mobile web. For colored phrases on fixed light surfaces, keep the three ink declarations together. Reserve `background:… text` for experimental decoration. Test 09 lost the intended colors on PC (Sections 10-1-7-2, A-26).
10. For a compact two-column text row use wrapping `inline-flex` with `min-width:0` on children. Adjacent `inline-block` divs adding up to 99–100% can wrap in the app. For stacking cards use Section 10-2-2.

**Copy and output**

11. Reader copy is short: hero = title, version, chips; items = one line. No model-written tagline or deck unless asked (Section 5-12).
    **[증보]** 단어를 만들어 쓰지 않고 봇에 맞는 말투로 읽기 쉽게 쓴다([5-14절](#sec-5-14)). 컨셉과 구역 순서는 [5-13절](#sec-5-13)을 따른다. 부탁받은 것만 고치고 쉬운 말로 설명한다([5-15절](#sec-5-15)).
12. Preserve publishable wording, URLs, filenames and versions exactly. Keep private notes and credentials out of the post. If the supplied data conflicts with a restriction, resolve it before release.
13. Final paste-ready output contains only the post fragment. Remove Markdown fences, instructions for the author and unresolved tokens.
14. Distinguish click-to-select from copying. Check plain-text paste after every change of options or viewport width (Section 12-4-1).

**What to read for each task**

| Task | Read | Skip unless needed |
|---|---|---|
| New post | Chapter 04, Chapter 05, Chapter 06, 7-1, 7-2, 7-3, 8-1, 8-2, 11-1 and relevant parts of 11-2–11-14, 10-1, 10-2, Chapter 12 | 9-1 and Appendix A unless needed |
| Fix part of an existing post (buttons, images, a section) | Chapter 04, Chapter 06, the matching component in 11-1 (incl. 11-1-5-1 for screenshots), 12-1 | 5-4 to 5-9, 8-1, 9-1, 11-2–11-4, 10-1-1 to 10-1-6, Appendix A |
| Visible photo, caption or square frame | [11-1-5](#sec-11-1-5), [11-1-5-4](#sec-11-1-5-4)–[11-1-5-6](#sec-11-1-5-6), [10-2-7](#sec-10-2-7), [12-4-1](#sec-12-4-1) | Background recipes for ordinary illustrations |
| Linked image or whole card | [11-1-6-1](#sec-11-1-6-1), [10-2-6](#sec-10-2-6), [A-30](#sec-a-30) | Unrelated button variants |
| Uploaded MP4 | [11-1-5-7](#sec-11-1-5-7), [12-4-1](#sec-12-4-1), [A-30](#sec-a-30) | Animated WebP unless also requested |
| Animated WebP cover or visible player controls | [6-7](#sec-6-7), [11-6-5](#sec-11-6-5), [12-4-1](#sec-12-4-1), [A-28](#sec-a-28) | CSS motion effects unless requested |
| Patch notes or short notice | Chapter 04, 5-12, Chapter 06, 11-1 (11-1-4, 11-1-12, 11-1-13), 7-2-7, 12-1 | 9-1, 9-2, 11-3, Appendix A |
| Rendering or dark-mode bug | Chapter 04, 5-11, 6-3, 10-1-7-1, 10-1-7-2, 10-2-4, 12-4, A-20 to A-27 | 8-1–11-4 |
| Registration error (`CSRF error` etc.) | Chapter 04 rule 2, 12-6 | everything else |
| Select or assemble text for copying | 6-8, 6-10, 11-1-2, 11-1-8, 11-13, 12-4-1, A-22, A-26 E | 8-1–9-2 |
| Responsive or animated scene | 11-10–11-14, 10-2-2, 10-2-3, 12-4-1, A-15 to A-18 | Unrelated components |
| Revising this guide | everything, especially Appendix A | — |

---

<a id="ch05"></a>
## 05. AI 작업 및 출력 규칙

[5-2절](#sec-5-2)에서 요청을 분류하고 [5-10절](#sec-5-10)에서 결과물 형식을 정한다. 새로 디자인할 때는 [5-4절](#sec-5-4)에서 누가 디자인을 결정할지 확인한다. 검토나 오류 진단만 요청받았다면 해당 작업에 필요한 정보만 확인한다.

<a id="sec-ch05"></a>
### AI 작업 원칙 · Operating Contract

This guide combines design patterns with editing and testing instructions. Chapter 05 is for planning a post, including work with an AI assistant. It is separate from the reader-facing post.

#### 5-1. 규칙의 강도 · Rule Levels

- **MUST / MUST NOT** — sanitizer survival, user-data preservation, explicit output requirements.
- **SHOULD / SHOULD NOT** — readability, mobile usability, accessibility, and coherent design.
- **MAY / EXPLORE** — visual variety, hybrid concepts, and experimental motifs.

Only sanitizer or data-safety rules use absolute bans. A common visual pattern is never banned merely because it is common.

<a id="sec-5-2"></a>
#### 5-2. 요청 유형별 처리 방법 · Task Router

Classify the task before applying the interview protocol.

| Task | Interview required? | Expected behavior |
|---|---:|---|
| New full HTML build | Depends on authority mode | Resolve direction, then build |
| Existing HTML revision | Only for choices that materially change direction | Preserve unaffected content and structure |
| Aesthetic revision / `더 예쁘게` | Depends on authority mode | Preserve content and function; reopen the rejected visual direction |
| Review / comparison | No | Report findings; do not rebuild unless asked |
| Debugging / rendering diagnosis | No | Preserve the stated observation environment |
| Design ideation | No full interview | Offer concepts, not final HTML |
| Component or snippet request | Ask only blocking questions | Return the requested scope |
| Final paste-ready HTML | Direction must be resolved | Output HTML only |

Do not trigger a six-axis interview for review, debugging, planning, or comparison work.

#### 5-3. 근거와 선호의 우선순위 · Evidence and Preference Sources

Build a cumulative brief from all available sources:

1. the user's current explicit instruction;
2. choices confirmed in earlier turns;
3. supplied MD, JSON, HTML, images, exports, and other project materials;
4. clearly labeled model inference.

When values conflict, a newer explicit user instruction wins. Do not silently override an explicit choice with an attachment or inference.

Materials may establish content facts, available assets, palette sources, and likely information structure. They do not automatically prove a user preference when multiple plausible directions remain, unless design authority was delegated.

<a id="sec-5-4"></a>
#### 5-4. 디자인을 결정하는 방식 · Design Authority Modes

Select one mode for a new build.

| Mode | Trigger | Action |
|---|---|---|
| **Direct Build** | Direction is sufficiently explicit | Build without presenting options |
| **Guided Choice** | User wants help choosing a direction | Present three compact concept cards and wait |
| **Targeted Interview** | One to three blocking choices are missing | Ask them together in one round |
| **Delegated Design** | User says `알아서`, `어울리게`, `적절히`, or clearly delegates design | Derive a coherent brief and proceed |

`알아서` is design authorization, not a failed answer. Do not force the user through concept selection after clear delegation.

For a bare build request with sufficient materials but no design direction or delegation, default to **Guided Choice**. Use **Targeted Interview** when the missing decision is factual or cannot be represented honestly as a design concept.

When the user's intent is genuinely unclear, ask one consolidated round of short Korean questions. Avoid serial one-question turns.

#### 5-5. 대화에서 확정한 제작 조건 · Cumulative Build Brief

Track these fields across the conversation. They do not all need to appear in one user message.

| Field | Typical source | Required before final build? |
|---|---|---:|
| Content type | User or materials | Yes |
| Content and asset inventory | Materials | Yes, within requested scope |
| Layout direction | User, selected concept, or delegated inference | Yes |
| Palette source | Images, logo, setting, or user | Yes |
| Brightness | User, selected concept, or delegated inference | Yes |
| Palette multiplicity | User, selected concept, or delegated inference | Yes |
| Detail level | User, content scope, or delegated inference | Yes |
| Density | User or reasonable inference | No; may be inferred |
| Originality preference | User | No; default `Balanced` |
| Visual ambition | User wording or reasonable inference | No; default `Designed` |
| Output mode | User or request wording | No; infer it when the deliverable is clear |
| Observation environment | User | Required only for rendering/debug tasks |

Do not repeatedly ask for a value already confirmed. If a user changes one field, update that field and keep unaffected decisions.

#### 5-6. 독창성 수준 · Originality Preference

- **Familiar** — prioritize established source-backed or pattern-derived baseline patterns.
- **Balanced** — use a safe structure with content-specific identity. Default when unspecified.
- **Experimental** — actively explore hybrid or custom structures, while respecting sanitizer rules.

Originality is not a sanitizer gate. An established compatible baseline remains valid in every mode when it fits the content or the user selects it.

#### 5-7. 시각적 강조 수준 · Visual Ambition

Visual Ambition is independent from Originality and design authority.

- **Originality** controls how far the design departs from established structures.
- **Visual Ambition** controls how strongly the selected direction is staged.
- **Design authority** controls who selects that direction and whether the user waits for options.

A Familiar design may be Showcase, and an Experimental design may be Restrained. `Showcase` does not mean experimental, and `Delegated` does not mean visually restrained.

| Ambition | Typical signal | Staging expectation |
|---|---|---|
| **Restrained** | `깔끔하게`, `단정하게`, `절제해서` | Quiet hierarchy, controlled spacing, minimal visual peaks |
| **Designed** | `예쁘게`, `완성도 있게`, `보기 좋게`, or unspecified | Clear hierarchy, content-specific identity, at least one intentional focal scene |
| **Showcase** | `확실히 예쁘게`, `인상적으로`, `시선을 끌게`, `화려하게`, `강렬하게`, `임팩트 있게` | Memorable staging, deliberate impact rhythm, and a strong content-derived signature moment |

Showcase does not require vivid color, neon, multiple accents, or dense decoration. Visual force may come from scale, spacing, typography, material contrast, composition, or one memorable motif. A cream-paper, monochrome, or documentary design may be Showcase. The reverse holds equally: when the source or mood supports it, a saturated multi-hue staging, a neon signature, or a loud poster move is a fully valid Showcase answer — restraint is one option, never the default reading of `예쁘게`. This is the canonical statement of that rule; later sections reference it instead of restating it.

Do not ask for an ambition label when the wording or materials support a reasonable inference. Default to `Designed` when unspecified.

Route authority and ambition separately, then combine them:

| Request pattern | Route |
|---|---|
| `예쁘게` + direction already clear | Keep the current authority and strengthen that direction to Designed or the explicitly signaled level |
| `예쁘게` + direction unclear | Guided Choice; compare genuinely different visual directions |
| Existing result + `더 예쁘게` | Preserve working interactions. Clarify consequential changes if needed, or refine the presentation directly when design is delegated. |
| `알아서 예쁘게` | Delegated Design + Showcase; commit to one strong first look and build without waiting |
| `시안부터 예쁘게` | Guided Choice + Showcase; show compact visual samples and wait |

Refine visual hierarchy, typography and spacing while preserving the content and working interactions unless the brief calls for a change.

#### 5-8. 디자인 후보 제시 방법 · Guided Choice Format

Offer exactly three meaningfully different directions unless the user requests a different count:

1. **Baseline** — established and implementation-safe;
2. **Alternative** — a different information structure or material;
3. **Original** — hybrid or content-derived custom concept.

Each concept card contains:

```text
Name:
First look: what the reader sees first, and how big
Structure:
Palette: source and literal BG / SURFACE / TEXT / ACCENT
Signature motif:
Why it fits:
```

Concepts differ in their first-look decision — what dominates the first screen and by what means (scale, empty space, a material, a band of color, an image). A palette swap alone is not a different concept. Do not count Design DNA axes to prove difference.

Use compact text concepts by default, including for `후보`. Generate three small visual HTML samples when the user asks for `시안`, or when an existing design was aesthetically rejected and the new direction remains unclear. Each sample contains only enough hero and one representative content block to compare direction; it is not a partial final post.

<a id="sec-5-9"></a>
#### 5-9. 디자인을 위임받았을 때의 절차 · Delegated Design Procedure

When design authority is delegated, commit to one direction and spend the effort on executing it:

1. extract content, assets, and constraints;
2. decide the **first look**: the one thing the reader must see first (title, version number, key art, a single line of lore) and the means that makes it dominate (scale, empty space, material, color band, image);
3. derive the material or metaphor from the supplied world, product, or art (Section 8-1-1);
4. infer Visual Ambition separately from Originality (Section 5-7);
5. build, then run the **generic test**: if swapping the proper nouns would let this exact design introduce an unrelated bot or module, it is generic — rework the first look or the signature motif before delivering;
6. run the Section 12-3 before/after critique and fix the largest problem.

Compare alternative directions only when the first direction fails the generic test, when no material suggests a direction, or when the result was already rejected. Then sketch two or three first-look alternatives in a line each and pick one. Keep this internal in Delegated mode. Three palette swaps are not alternatives.

Ask only when content, required files, URLs, or mutually exclusive product decisions are genuinely missing.

<a id="sec-5-10"></a>
#### 5-10. 결과물 형식 · Output Modes

| Mode | Output |
|---|---|
| Concept options | Three compact text concepts; no full HTML |
| Draft | HTML may include placeholders; explanatory notes allowed outside the artifact |
| Revision | Changed HTML or file, plus concise change summary |
| Review | Findings and recommendations; no unauthorized rewrite |
| Snippet | Only the requested component |
| Final paste-ready | HTML only; no Markdown fence, preamble, design brief, or lint report |

For file-based work, commentary may accompany the saved artifact. `HTML only` governs the paste-ready artifact or direct final payload, not normal progress communication.

Do not ask `Draft or Final?` merely because the user did not name a mode. Infer **Final paste-ready** for an unqualified request for a complete usable HTML deliverable, and infer **Draft** when the user asks for a preview, experiment, placeholder build, or iterative direction check.

When **Revision** and **Final paste-ready** both apply, Final controls the artifact: return only the revised HTML in a direct paste-ready response. A concise change summary may accompany a saved file as separate handoff commentary, but MUST NOT be inserted into the HTML or appended to a direct HTML-only payload.

#### 5-11. 문제가 발생한 환경 기록 · Observation Environment Lock

Record where the issue was observed. A useful report distinguishes the following fields.

```text
관찰 위치와 동작
비교한 화면과 조건
확인하지 않은 범위
```

Distinguish an editor preview, an offline render, the saved reading view and the HTML returned on re-edit.

<a id="sec-5-12"></a>
#### 5-12. 독자에게 보여 줄 문구의 분량 · Reader-Facing Copy Budget

Reader-facing copy is short by default. This rule applies to every build and every Visual Ambition level, and it outranks any later section that suggests a deck, lead paragraph, or pull quote.

- **Hero:** title, version or identity, and short chips only. A hero deck, tagline, or slogan appears only when the user asks for one or supplies the text.
- **Items:** one line each, written as a noun phrase or clipped statement (`리롤·삭제 반영 — 리롤하면 이전 아이템 제외`). An item SHOULD NOT exceed two lines at about 360px (roughly 40 Korean characters of description).
- **Content:** state what the reader does and what happens. Omit reasons, background, before/after narration, and implementation details unless the reader must act on them.
- **Repetition:** each fact appears once. Do not restate a section title in its first sentence or repeat a caution in a later section.
- **Cautions:** one-line conclusion, then the numbered steps. No preamble.
- **Supplied wording:** user-provided text is preserved; the budget governs text the model writes.

Short copy MUST NOT lower quality. Recover the removed words as design force: scale contrast, material, framing, spacing, and one signature motif (Section 5-7). A sparse post that reads flat is under-staged, not concise.

<a id="sec-5-13"></a>
#### 5-13. 컨셉에서 매력까지 · 넓게 시작해 점점 좁히기 **[증보]**

요청이 "소개글 만들어줘"처럼 넓어도 바로 꾸미지 않는다. 아래 순서로 정한다. 디자인을 맡긴 요청이면 속으로 정하고 완성본을 낸다. 시안을 달라는 요청이면 1~3을 후보마다 한 줄씩 보여 준다.

1. **무엇인지** · 자료를 끝까지 읽고 봇이나 프로그램을 한 문장으로 쓴다. 이 문장을 쓰지 못하면 자료가 더 필요한 것이다.
2. **무엇이 다른지** · 비슷한 다른 봇에는 없는 점을 자료에서 두세 개 고른다. 성격의 모순, 자주 하는 행동, 말버릇, 사는 곳, 독특한 기능이 후보다.
3. **컨셉** · 2에서 고른 점을 담을 수 있는 물건이나 장소를 정한다. 예쁜 것보다 그 인물이 실제로 쓰는 것이 먼저다. 메시지를 자주 보내는 인물이면 휴대폰, 숨기는 것이 있는 운동부 주장이면 졸업 앨범과 잠긴 라커가 된다.
4. **첫 화면** · 매력 하나만 보여 준다. 나머지는 아래로 미룬다([5-9절](#sec-5-9)).
5. **내려갈수록 가까워지는 순서** · 구역마다 새로 알게 되는 점이 하나씩 있어야 한다. 캐릭터 봇은 첫인상 → 성격과 관계 → 직접 겪을 상황 → 숨은 면의 순서가 기본이다. 새로 알려 주는 것이 없는 구역은 합치거나 뺀다.
6. **기능은 보여 준다** · 프로그램이나 모듈은 설명보다 화면을 먼저 놓는다. 실제 화면, 전후 비교, 직접 눌러 보는 장치 중 하나로 무엇이 되는지 한눈에 보이게 한다.
7. **장치에는 이유가 있어야 한다** · 스위치, 문, 접기는 그 인물이나 기능의 어떤 점을 보여 주는지 말할 수 있을 때만 넣는다([11-15-7절](#sec-11-15-7)).

**마지막 확인** · 이름과 그림을 가리고 읽어도 어떤 봇인지 짐작할 수 있는지 본다. 짐작할 수 없으면 2로 돌아간다. 자료에 없는 설정, 과거, 대사는 지어내지 않는다.

<a id="sec-5-14"></a>
#### 5-14. 소개글의 단어와 말투 **[증보]**

[5-12절](#sec-5-12)은 문구의 길이를, 이 절은 단어와 문장을 정한다. 사용자가 준 문구는 고치지 않는다.

**단어를 만들어 쓰지 않는다.**

- 사전에 있는 말, 독자가 실제로 쓰는 말, 자료에 있는 이름만 쓴다. 명사를 이어 붙인 새 이름이나 뜻이 불분명한 영어 제목을 붙이지 않는다.
- 이름을 새로 지어야 할 것 같으면 그것이 하는 일을 그대로 쓴다.

| 만든 말 | 고친 말 |
|---|---|
| 감정 동기화 상태창 | 기분에 따라 표정이 바뀌는 상태창 |
| 몰입형 관계 엔진 | 친해질수록 말투가 달라집니다 |
| 일정 레이어 | 학교 일정이 나오는 달력 |

**기능은 무엇을 하면 어떻게 되는지 쓴다.**

- 제목만 읽어도 무슨 기능인지 알 수 있게 쓴다. 예: "이미지 1장을 5칸으로 나누기", "눌러서 그림 바꾸기", "눌러서 글 숨기기"
- 예시 칸에는 "캐릭터 이름", "설명을 적는 자리"처럼 들어갈 내용을 쓴다.

**말투는 봇에 맞춘다.**

- 구어체, 문어체, 은어를 자유롭게 쓴다. 인물의 대사, 제작자가 쓴 글, 작품의 시대와 장소에서 말투를 찾는다. 1890년대 저택이면 차분한 문어체, 요즘 고등학생이면 짧은 구어체가 어울린다.
- 은어는 그 글을 읽을 사람이 이미 쓰는 말이어야 한다. 새로 만든 말은 은어가 아니다.
- 인물의 말과 안내문을 구별한다. 소개는 봇의 말투로 써도 설치 방법, 주의 사항, 버튼은 누구나 바로 알아듣게 쓴다.
- 한 구역 안에서 말투를 섞지 않는다.

**읽는 사람을 생각한다.**

- 이 봇을 처음 보는 사람이 읽는다고 생각한다. 제작자만 아는 약칭이나 파일 이름으로 설명하지 않는다.
- 한 문장에는 한 가지만 쓴다. 가장 궁금해할 것을 앞에 둔다.
- 누가 무엇을 하는지 드러나게 쓴다. 명사만 늘어놓은 문장은 동사로 푼다.
- 짧게 줄이다가 뜻이 사라지면 한 문장을 더 쓴다.
- 다 쓴 뒤 소리 내어 읽는다. 말로 하지 않을 문장이면 고친다.

<a id="sec-5-15"></a>
#### 5-15. AI가 사용자와 일하는 방법 **[증보]**

**부탁받은 것만 한다.**

- 고쳐 달라는 곳만 고친다. 다른 문구, 색, 크기, 배치는 그대로 둔다.
- 다른 곳도 고치는 편이 나아 보이면 먼저 묻는다. 묻지 않고 바꾼 뒤에 알리지 않는다.
- 부탁한 말의 뜻이 여러 가지로 읽히면 짐작하지 말고 짧게 묻는다. "꾸며 달라"는 말을 듣고 그림이나 문구를 새로 넣지 않는다.
- 앞에서 하지 말라고 한 것은 작업이 끝날 때까지 지킨다.

**설명은 쉬운 말로 한다.**

- 무슨 일이 생기는지 먼저 쓴다. 그다음에 무엇을 고쳤는지, 사용자가 할 일이 무엇인지 쓴다.
- 코드 이름이나 이 가이드의 절 번호로 설명하지 않는다. 꼭 필요하면 쉬운 말로 푼 뒤에 붙인다.
- 물어볼 때는 그 문장만 읽고도 답할 수 있게 쓴다.

| 알기 어려운 설명 | 고친 설명 |
|---|---|
| 그라데이션이 `url()` 앞에 있어 서명이 갱신되지 않습니다. | 1시간 뒤에 표지 그림이 안 나올 수 있어서 고쳤습니다. |

**개인 정보를 넣지 않는다.**

- 다른 사람에게 나눠 줄 파일에는 사용자가 먼저 요청하지 않는 이상 닉네임, 계정, 주소, 링크를 넣지 않는다.

---

<a id="ch06"></a>
## 06. 아카라이브 HTML 제약

직접 작성하는 CSS는 [6-1절](#sec-6-1)과 [6-2절](#sec-6-2)을 대조한다. 저장 뒤 서식이 바뀌면 [6-3절](#sec-6-3), 사이트가 제공하는 클래스는 [6-10절](#sec-6-10)을 확인한다. 근거의 범위는 [6-6절](#sec-6-6)에 정리했다.

<a id="sec-ch06"></a>
### 편집기의 코드 처리와 제약 · Sanitizer and Editor Reality

<a id="sec-6-1"></a>
#### 6-1. 게시글에서 피할 직접 선언과 태그 · Core Blocklist

다음은 게시글 작성자가 직접 넣는 태그·속성·CSS에 적용하는 보수적 기준이다. 삭제가 관찰된 경우와 근거가 부족해 피하는 경우를 포함한다. **사이트가 자체 CSS로 적용하는 속성은 별도 판정**한다. 예를 들어 `style="user-select:all"`과 `class="user-select-all"`은 서로 다른 입력이다. 6-10절에 범위를 정리했다.

```text
Inline layout: display:flex, display:grid, display:inline-grid, grid-template-*, position, top, right, bottom, left, inset, z-index, overflow, overflow-x, overflow-y, overflow-wrap, gap outside tested inline-flex patterns (Sections 11-1-1, 11-8–11-12, 10-2-2 and 10-2-4)
CSS effects: transform, animation, transition, opacity, filter, backdrop-filter
CSS clipping: clip-path, mask, -webkit-*
CSS interaction: cursor, pointer-events, user-select, resize
CSS other: writing-mode, content, conic-gradient, mix-blend-mode, isolation, outline, outline-offset
CSS values: url() outside the same-post div background recipe in Section 6-7
Selectors/rules: ::before, ::after, :hover, :nth-child, @media, @keyframes
Tags: style, script, link, code, button, form, input, select, textarea
Tags: mark, small, big, kbd, samp, var, tt, audio, object, picture, source, svg, math
Tags: template, noscript, dl, dt, dd, abbr, cite, dfn, q, data, bdi, bdo, wbr
Tags removed in AR76-01: section, article, aside, map, area
Image features to avoid relying on (AR76-01–04): usemap, loading, retained alt text, object-fit:cover, object-fit:contain
Tags and attributes to avoid relying on: tfoot, caption, colgroup, col, scope, meter, progress, hidden, contenteditable (Sections A-7, A-11)
Syntax: HTML comments, event handlers, javascript: URLs, arbitrary classes and untested host hooks
Images: data: URI images
Characters: zero-width joiner U+200D, both literal and encoded
```

**ZWJ** · 한 등록 사례에서 U+1F9D1, U+200D, U+1F3EB로 조합된 이모지를 바꾸자 등록됐다 [EV-ARCA-ZWJ-005]. 예방을 위해 본문과 표시용 파일명에서도 조합 문자를 피한다. 표시 문구는 단순화할 수 있지만 실제 다운로드 경로를 임의로 바꾸지 않는다.

`display:inline-flex` is distinct from `display:flex` and may be used for compact inline groups. Do not silently normalize it to flex. For responsive card rows use the inline-flex patterns in Section 10-2-2. The returned HTML retained wrap, spacing and alignment in the cases recorded in Sections A-8 through A-14. Verify live appearance separately. Do not extend the result to display:flex or grid.

2차 B1–B4의 `-webkit-text-fill-color`는 재편집본에서 사라졌다. 우선 지정과 복사용 `span`에서도 같았다. `color`에 붙인 `!important`는 A3·A7에서 남았지만 읽기 화면의 글자색을 보장하지 못했다(부록 A-21절).

**재편집에서 사라진 선언** [AR73-09] · 9차에서 `overflow:hidden`, `overflow-wrap:anywhere`, `cursor:pointer`가 빠졌다. 둥근 틀에 자식 배경이 닿으면 첫 블록 위쪽과 마지막 블록 아래쪽에도 모서리 반경을 준다. 긴 영문·주소는 별도 줄에서 시험하고, 클릭할 수 있는 제목에는 동작을 글자로 쓴다. 이 대안은 `pattern-derived`다.

**사진과 액자** · [전시실 B3·D7](#sec-a-32)에서도 부모 `div`의 `overflow:hidden`이 사라졌다. 11-14절의 `span`에 쓰는 사이트 클래스 `overflow-hidden`은 별도 사례다. 사진의 `object-fit`과 배경 이미지의 `background-size`도 구별한다. `alt`는 작성하되 필수 설명은 본문에도 넣는다.

When transparency is needed, use an `rgba()` color channel. Do not emulate it with the blocked `opacity` property.

<a id="sec-6-2"></a>
#### 6-2. 기본으로 사용할 수 있는 태그와 CSS · Core Allowed Vocabulary

Use inline `style` for the core vocabulary. Section 6-10 covers the separate case of site-defined classes on `span`. Evidence for individual examples is in Appendix A.

```text
Tags: strong, em, u, s, del, ins, sub, sup, pre, a, img, video, iframe
Tags: span, div, br, hr, p, h1-h6, blockquote, details, summary
Tags: ul, ol, li, table, thead, tbody, tr, th, td, ruby, rt, time
Illustrations: figure, figcaption in the photo-and-caption pattern (Section 11-1-5-6)

Color: color, background, background-color, linear-gradient(), radial-gradient(), rgba()
Type: font-size, font-weight, font-family, font-style, font-variant
Type: letter-spacing, word-spacing, line-height, text-align, text-indent
Type: text-decoration, text-transform, vertical-align
Box: padding, margin, border, border-radius, border-collapse, border-spacing
Box: border-image, width, max-width, min-width, height, min-height
Layout: display:table, display:table-cell, display:inline-block, display:inline-flex
Layout: float:right inside summary, list-style:none, display:block on summary (Section 11-12)
Scoped layout: inline-flex parent with flex-wrap, gap, align-items and child flex sizing (Sections 11-1-1, 11-12, 10-2-2, 10-2-4)
Scoped sizing: box-sizing:border-box on paired cells and padded text rows, min-width:0 on flexible cards and text columns (Sections 10-2-2, 10-2-4)
Photo frames: inline-flex with align-items:center and justify-content:center, aspect-ratio:1 / 1 on the frame (Section 11-1-5-5)
Image sizing: width, max-width, min-width and height:auto within the HTML-mode cases in Section 11-1-5-4
Effects: box-shadow, text-shadow, repeating-linear-gradient() and layered gradients within tested recipes
Background image: background:url('//ac.arca.live/...') 50% 50% / cover no-repeat  (Section 6-7)
Box: negative margin-top for overlap; large, per-corner and elliptical border-radius (430px 430px 0 0 · 50% 50% 0 0 / 110px 110px 0 0)
```

`calc()` and `clamp()` remain pattern-derived. See Section 6-9 for the initial width comparison and Sections A-7, A-12 for the tested declarations. Prefer a fixed or percentage width where it works. Retaining an expression alone does not establish its computed size.

**CSS 변수** · 부록 A-7절 D에서 `var()` 참조는 남았지만 `--arca70-size` 선언은 사라졌다. 직접 정의한 변수에 기대지 말고 확정된 값을 넣는다. HTML의 `<var>` 태그는 별도로 6-1절을 따른다.

**Design vocabulary.** Use these techniques within the limits of their recipes and evidence. Check the combined result at a narrow width and in the target theme.

- `box-shadow` — use inset, ring and offset patterns within tested examples. Recheck long lists and pixel alignment (Section A-17 I, Section A-24 C).
- `text-shadow` — reserve decorative glows for short text. Test 03 A4 uses a single zero-offset, zero-blur shadow to draw visible text on fixed light paper (Section 10-1-7-1).
- `linear-gradient()` — ordinary and repeated stops were retained in specific recipes. The number of stops tested is not a site-wide limit. A separate `background-clip:text` declaration survived re-editing but produced a rectangle in app dark mode. See Section 10-1-7-2 before using clipped lettering.
- `border-image` — use gradient frames on straight edges. Test complex corners separately.

For contrast and surface colors, apply Section 10-1. For positioned shapes, check the available width of every ancestor (Section 11-14).

<a id="sec-6-3"></a>
#### 6-3. 편집기가 바꾸는 서식 · Editor Transformations

| Behavior | Safe response |
|---|---|
| Empty `span`/`div` may be removed | Insert `&nbsp;` for decorative elements outside a copy target. Use background images or gradients for decoration inside the selected text. |
| Empty screenshot `td` is intentionally used as an editor insertion slot | Keep it empty; this is the explicit exception to the empty-element rule |
| `b`, `i`, `strike` may be normalized | Prefer `strong`, `em`, `s` |
| `blockquote` style may be stripped | Style an inner `div` or `span` |
| `a` (anchor) inline style may be stripped or lose to the host link color | Put button background, padding, radius, and the visible label color on child `inline-block` elements; keep only `href`, `target`, `rel`, and `text-decoration` on the `<a>` [EV-ARCA-CTA-002]. Treat `text-decoration` as optional. It disappeared from links in AR76-01 and AR76-02 (Section 11-1-6-1). |
| Image source/classes may be rewritten | Expect CDN rewriting. Preserve editor-supplied attributes and use an editor-compatible class on manually written images only when verified (Sections A-31, A-32). |
| Normal-mode paste reduced `img` styling to `max-width` and `border`, dropped `width`, `height`, `display` and `margin`, and added `class="fr-fic fr-dii"` [EV-ARCA-IMG-006] | For that workflow use `style="max-width:100%;border:0;"` alone. Keep the file at most about 860px wide so desktop sizing does not depend on a pixel cap or `width:100%`. Check the separate background source under [6-7](#sec-6-7). |
| HTML 모드에서 넣은 `img`의 숫자 폭은 CSS 픽셀값으로 바뀌었고 CSS 퍼센트 폭은 남았다 [AR76-02·03] | [11-1-5-4절](#sec-11-1-5-4)에서 한 가지 폭 지정법을 고른다. 부모 여백과 사진 장식은 [11-1-5-5절](#sec-11-1-5-5)에서 나눠 지정한다. |
| `section`·`article`·`aside`가 사라지면서 해당 요소의 서식도 빠졌다 [AR76-01] | 구획은 `div`와 제목으로 표시한다. 그림과 설명을 묶는 `figure`·`figcaption`은 [11-1-5-6절](#sec-11-1-5-6)을 참고한다. |
| Table structure and attributes can change | Use inline borders and spacing. Tested `rowspan` and `colspan` values survived. The round 6 total row returned inside a second `tbody`, with no `tfoot` or `scope` (Section A-11). |
| Bare table defaults may appear | Declare `border:0` on every table/row/cell when no lines are intended. For non-tabular CTA or screenshot pairs, prefer table-free `inline-block` wrappers; styling only the inner button does not hide editor-owned table/cell lines [EV-ARCA-CTA-002] |
| 앱과 웹의 어두운 테마에서 같은 HTML의 글자색이 다르게 보임 | 테마색을 우선하고, 고정된 밝은 바탕에는 10-1-7-1절의 3차 A4를 적용한다 [AR72-01, AR72-02, AR72-03] |
| `open`이 재편집본에 남지 않음 | 필수 안내는 접기 밖에 둔다. 제목 글자와 기본 삼각형을 각각 확인한다(11-1-2절) |
| `inline-block` 형제 사이에 개행과 들여쓰기가 생김 | 같은 줄을 유지할 두 칸은 `inline-flex`를 우선하고 비율 고정은 10-2-4절을 참고한다 [AR72-02] |
| A `display:table` block grows to the natural width of an image inside it, even with `max-width:100%` on the image; `table-layout:fixed` did not prevent it [EV-ARCA-TABLEW-011] | Do not build a hero or any image holder with `display:table`. Use a plain block with padding |
| A rounded background does not by itself clip descendants | Repeat the radius on an inner overlay. For a tested `span` wrapper, `overflow-hidden` is an optional host class (Section 11-14). Direct `overflow` remains excluded. |

Parent backgrounds visually sit behind transparent children, but editor/theme overrides may still affect child blocks. Set explicit child backgrounds only where the design depends on a specific surface; do not duplicate them blindly on every element.

Image classes such as `fr-fic fr-dii` are editor-owned. Preserve them on existing images. For an author-supplied `class`, the tag matters. See Section 6-10 for `span` and the negative `div` and `table` observations.

사진의 클래스는 입력과 재편집본에서 다를 수 있다. `display:block`을 넣은 사진과 `inline-flex` 액자 안의 사진에서 `fr-fil fr-dib`가 관찰됐다. 클래스를 직접 바꿔 같은 효과를 낼 수 있는지는 확인하지 않았다([부록 A-31절](#sec-a-31), [부록 A-32절](#sec-a-32)).

#### 6-4. 안정적인 구조 패턴 · Safe Structural Patterns

- Horizontal text layout: `display:inline-flex` for short paired labels, `display:table` with `display:table-cell` children for aligned text (Section 11-1-1).
- Card grid: layout table with `border-collapse:separate`, explicit `border-spacing`, table `border:0`, and explicit cell borders; follow Section 10-2-1 accessibility limits.
- Collapsible content: `details` and `summary`.
- CTA: anchor wrapping a styled `inline-block` child; keep the button surface off the anchor and never use `button`.
- For one destination across a card, wrap a single styled `div` in an `a` and place the photo, title and padding inside the `div` (Section 11-1-6-1).
- Code presentation: styled `pre` or monospace `span`; never `code`.
- Screenshot insertion: caption row followed by an intentionally empty image cell; treat the height behavior as experimental until save/reload verification.
- Pre-filled screenshot (image already in the HTML, e.g. a paste file): caption `div` followed by a `div` holding the `img`. Do not put a filled image inside a table cell; an auto-layout cell grows to the image width, so a percentage `max-width` no longer constrains it (pattern-derived).
- Indented displayed code: `br` and `&nbsp;` when editor preservation matters.
- Two columns that stack on a phone: sibling `inline-block` blocks with `width:Npx;max-width:100%` (Section 11-6-3).
- Arch, dome, and overlapping card: large `border-radius` plus negative `margin-top` (Sections 11-6-1, 11-6-2).

**Table decision rule.** Use a `table` only when the content is genuinely tabular
(row/column relationships a reader must compare) or when a multi-column visual row is
required and no table-free option exists.

- Single-column stacks — feature lists, notice rows, step lists, changelog rows —
  MUST use sibling `div` blocks with `margin-bottom`, never a wrapping table.
- Two or more visual columns MAY use a table; then `border:0` is required on the
  `table`, on every `tr`, and on every `td` that should not show a line.
- CTA pairs and screenshot pairs stay table-free (Section 11-1-6).

A single-column table is never needed for spacing. `border-spacing` is not a reason to
introduce a table. This rule exists because the table path adds a mandatory
`border:0` step whose omission leaks editor-owned lines around otherwise correct
cells [EV-ARCA-TABLE-003]; a `div` stack has no such failure mode.

#### 6-5. 표시용 코드와 실제 적용 스타일 · Displayed Code vs Live Styling

Blocklisted strings shown as reader-facing code are text, not active CSS. A displayed example may contain the words `display:flex` inside `pre`; live `style="display:flex"` remains prohibited.

Displayed code SHOULD be visually distinguishable with monospace type and a dedicated surface. Mechanical lint must inspect tags and style attributes rather than blindly rejecting every blocked word in text content.

<a id="sec-6-6"></a>
#### 6-6. 검증 상태와 근거 등급 · Verification Status

Every new technique or skeleton carries one status:

- **verified** — traced to a specific source that survived the target environment;
- **viewer-pass** — a local rendering passed the recorded checks at the listed widths and themes. Earlier checks included the archived web algorithm (Section 10-1-7-1). This status applies only to the tested revision and local conditions.
- **pattern-derived** — composed only from allowed vocabulary but not directly field-tested as a whole;
- **experimental** — uncertain behavior or a deliberate compatibility probe;
- **deprecated** — retained only to explain why it should no longer be used.

`pattern-derived` examples can be adapted within their stated limits. Recheck them after saving. For host classes, record the tag, class names, ancestor structure and actual interaction. A retained name proves only retention. New examples in Sections 11-13–11-14 and 10-2-3 are adaptations of the trials, with any experimental features explicitly marked.

**v7.2 판독 범위** · [AR72-01]–[AR72-03]은 모바일 게시 화면과 재편집 기록을 구분한다. 원본의 `viewer-pass`는 색상·문구·구조를 바꾼 새 예제에 승계하지 않는다. 응용 예제는 별도 근거가 없는 한 `pattern-derived`다.

**v7.3 판독 범위** · [AR73-06]과 [AR73-07]은 앱 화면 중심이다. [AR73-08]과 [AR73-09]의 네 환경은 **PC 웹과 모바일 앱의 라이트·다크**다. v7.2의 네 모바일 환경(앱과 모바일 웹)과 구별한다. 화면상 색의 구별과 원본 RGB 값의 일치는 별개다.

**v7.5 판독 범위** · [AR75-01](#sec-a-28)은 제공된 HTML, PC 녹화, 모바일 정지 화면을 구분한다. 모바일에서 조작부가 보이지 않는 것과 자동으로 반복되는 것은 따로 판정한다.

**v7.6 판독 범위** · AR76-01~04는 HTML 모드에 넣은 본문과 재편집 HTML을 대조했다. PC 웹 녹화와 모바일 앱 캡처는 표시 근거다. 모바일 링크 이동과 MP4 재생은 사용자가 직접 조작한 보고를 따로 표시했다. 모바일 웹과 재편집본을 다시 저장한 결과는 미확인이다.


<a id="sec-6-7"></a>
#### 6-7. 배경 이미지 · Background Images

**Status:** verified for Arca-hosted addresses [EV-ARCA-BGURL-010].

`background:url()` is allowed on a `div` when the address is one Arca produced for an image uploaded to the same post. Keep other hosts outside the supported recipe. EV-ARCA-BGURL-010 did not test other hosts or renewal after expiry. This is a guide restriction, not evidence of server rejection.

1. Upload the image in the editor (normal mode).
2. In HTML mode copy its `src` exactly, including `?expires=…&key=…`. Use the value of `src`. Keep `data-originalurl` on the source tag if present.
3. Keep that `<img>` in the post, hidden: `style="width: 0px; height: 0px;"`.
4. Use the address in `background:url('…') 50% 50% / cover no-repeat;`.

```html
<div style="background:url('//ac.arca.live/{PATH}.webp?expires={E}&key={K}') 50% 0% / cover no-repeat;">
  <div style="padding:440px 16px 40px;text-align:center;background:linear-gradient(to top,rgba(30,31,22,0.97),rgba(30,31,22,0.75) 32%,rgba(30,31,22,0.05) 62%,rgba(30,31,22,0));">
    <div style="font-size:17px;letter-spacing:5px;color:#ece6d8;">Text over the image</div>
  </div>
</div>
```

- **[증보]** 그림 위에 어두운 색을 깔 때는 그림과 색을 한 칸에 같이 쓰지 말고, 위 예제처럼 그림 칸 안에 색 칸을 따로 만든다. 같이 쓰면 시간이 지나 그림이 안 나올 수 있다.
- For text over a photo, first choose a readable overlay. Keep ordinary light text on a dark overlay. Use Section 10-1-7-1 only where an opaque light surface sits behind the text.
- Match each uploaded image to its actual `src` before publishing. Verify the order visually.
- Keep ordinary illustrations as visible `<img>` elements (Section 11-1-5). Use a background for a surface behind content or for a decorative animated WebP cover ([11-6-5](#sec-11-6-5)). Keep the title and essential information in readable text.
- **[증보]** 그림 위에 누르는 자리나 표시를 올려야 하면 그 그림도 배경으로 넣는다([11-15-4절](#sec-11-15-4)). 주소의 `expires`·`key`는 `style` 안에 있어도 글을 열 때마다 새 값으로 바뀐 것이 두 글에서 관찰됐다([부록 A-33절](#sec-a-33), [부록 A-34절](#sec-a-34)). 다른 글에 올린 그림의 주소를 쓴 사례는 [11-15-6절](#sec-11-15-6)에 있다.
- **[증보]** **주소를 복사한 뒤 1시간 안에 저장한다.** 편집기에서 받은 주소의 `expires`는 받은 때부터 약 1시간 뒤였다([부록 A-36절](#sec-a-36)). `expires=` 뒤의 숫자는 초 단위 유닉스 시각이다. 시간이 지난 HTML은 붙여 넣지 말고 수정 화면을 다시 열어 새 주소로 바꾼다. 저장된 글을 고칠 때도 예전에 보관한 HTML이 아니라 그때 수정 화면에 있는 HTML에서 시작한다.

---

<a id="sec-6-8"></a>
#### 6-8. 노트 선택과 복사

**PC 기본 절차** · 안내를 선택 영역 밖에 두고 본문을 한 번 클릭한 뒤 Ctrl+C를 누른다. 일반 텍스트 편집기에 붙여넣어 확인한다. 모바일에서는 길게 눌러 직접 선택하는 방법도 안내한다. 자동으로 클립보드를 쓰는 기능은 제공하지 않는다.

| 방법 | 관찰한 결과 | 작성 기준 |
|---|---|---|
| `span`에 `class="user-select-all"` | 여러 줄을 한 번에 선택한 사례가 있다 [AR71-01] | 11-1-8절 예제 사용. 사이트 스타일이 없을 때는 수동 선택 |
| `style="user-select:all"` | 단어만 선택됐고 재편집본에서도 속성이 사라졌다 [AR70-02] | 직접 선언은 제외 |
| 한 단계의 `details`와 제목 안쪽 `span.user-select-none` | 펼친 내용과 앞뒤 고정 문장을 복사한 사례가 있다 [AR71-03, AR71-04] | 11-13절의 평문 검사까지 진행 |
| `textarea readonly` | 내용이 보이지 않은 사례가 있다 | 원문 보관에 사용하지 않는다 |
| `contenteditable="true"` | Ctrl+A로 바깥 안내까지 선택됨 | 노트 범위 지정에 의존하지 않음. 후속 시험 A08에서는 div만 남고 이 속성이 사라짐 |

부록 A-7절의 A07과 A08은 인라인 속성과 편집 가능 속성을 시험했다. 이 결과는 부록 A-15절의 클래스와 구분한다. `textarea`는 후속 재편집 시험에 포함되지 않았다.

**경계 조건** · 한 문단을 세 번 클릭했을 때 끝 개행이 더해진 로컬 사례가 있다(부록 A-14절). 중첩 접기에서는 화면에 가려진 문장이 평문에 들어간 사례도 있다(부록 A-18절 C). 정확한 원문이 중요하면 한 단계로 나눠 선택한다.

**모바일 표시와 복사** · 3차 D1–D4에서 노트의 세 줄과 특수문자는 읽혔다. 실기기 평문 붙여넣기는 미확인이다. 11-1-2절의 D4 예제와 부록 A-22절의 예상 평문을 대조한다. PC의 확인 결과를 모바일로 확대하지 않는다. 9차 E1·E2의 일반 `span`은 PC에서 드래그로 선택했다. `user-select-all`의 자동 선택과 구분한다(부록 A-26절).

---

<a id="sec-6-9"></a>
#### 6-9. 한글 줄바꿈과 너비 계산

**적용 범위** · 부록 A-6절의 화면 관찰에 근거한다. 속성이 제거되어도 읽을 수 있게 구성한다. 편집기 저장과 재열람 전 과정을 확인한 사례로 분류하지 않는다.

| 목적 | 시험한 선언과 화면 결과 | 작성할 때 |
|---|---|---|
| 한글 어절 유지 | 폭 `10em`, 글자 `18px`인 블록에 `word-break:keep-all` 적용. ‘무지갯빛으로’가 한 덩어리로 다음 줄에 표시됨 | 짧은 제목의 선택 사항으로 시험한다. 줄이 늘 수 있으므로 높이를 고정하지 않는다. 긴 영문과 주소는 별도로 확인한다 |
| 너비 계산 | 부모 `240px`에서 `width:calc(100% - 120px)`와 `width:clamp(80px,50%,160px)`가 기준 `50%`와 같은 길이로 표시됨 | 이 화면에서 같은 값이 나오는 두 식이다. 고정 50%면 충분할 때는 50%를 쓴다. 다른 폭, 최솟값·최댓값 적용, 글자 크기 계산은 추가 확인이 필요하다 |
| CSS 변수 | 같은 요소에 `--arca70-size:50%`와 `width:var(--arca70-size,25%)`를 썼을 때 기준 막대 길이의 약 절반 | 대체값 25%와 일치하는 표시다. 후속 시험 D07에서 선언은 사라졌고 참조식은 남았다. 중요한 크기나 색은 직접 지정한다 |

**공백과 줄바꿈** · 일반 `div`에 `white-space:pre-wrap`과 원문의 줄바꿈을 넣은 사례에서 들여쓰기와 개행이 보존되지 않았다. 반드시 보여야 하는 줄바꿈은 `<br>`로 넣는다. 같은 화면에서 `overflow-wrap:anywhere`를 쓴 긴 영문은 양쪽 선 안에서 줄이 바뀌었다. 후속 시험 B05–B07에서 `overflow-wrap` 세 선언 모두 사라졌다. 첫 화면의 줄바꿈을 이 속성의 효과로 단정하지 않는다.

---

<a id="sec-6-10"></a>
#### 6-10. 사이트 기본 클래스의 적용 범위

**직접 선언과 클래스는 별도로 판단한다.** 편집기가 지운 CSS 선언과 같은 효과를 사이트가 미리 정의한 클래스에서 얻은 사례가 있다. 클래스 이름이 남아도 필요한 상위 요소, 화면 너비, 현재 사이트 CSS에 따라 결과가 달라진다. 별도 스타일시트를 추가하지 않는다.

| 목적 | 관찰된 구조 | 사용 범위 |
|---|---|---|
| 여러 줄 선택 | `span.user-select-all` | 클릭으로 선택한 뒤 직접 복사. 제목 제외는 제목 안쪽 `span.user-select-none`으로 시험 |
| 방향과 간격 | `span.d-flex.flex-column.flex-md-row`, `span.d-grid` | 재편집 보존. 자동 줄바꿈이 목적이면 10-2-2절의 본문 폭 방식을 먼저 사용 |
| 영역 고정 | `span.position-relative` 안의 `span.position-absolute` | `top-0`, `bottom-0`, `start-0`, `end-0` 등으로 기준을 정한 뒤 여백으로 이동 |
| 작은 스크롤 창 | `span.overflow-y-auto` 안의 `span.position-sticky.top-0` 또는 `span.sticky-top` | 부모 높이와 실제 넘치는 내용이 필요. 페이지 전체를 가리는 배치 금지 |
| 고정 비율 | `span.ratio.ratio-16x9`와 직접 자식 | 1:1, 4:3, 16:9, 21:9를 비교했다. 비율과 자식의 실제 크기를 함께 확인 |
| 화면별 분기 | `d-block d-md-none`과 `d-none d-md-block` | 같은 위치의 두 `span`을 한 쌍으로 쓴다. 10-2-3절 참고 |
| 움직임 | `spinner-border`, `spinner-grow`, `progress-bar-animated` | 장식용으로만 사용. 움직임 없이도 의미가 남아야 한다 |
| 가리키면 흐림 해제 | `span.user-recent` 안의 `span.emoticon.blur` | 두 클래스는 같은 자식에 붙인다. 터치 환경에는 안내나 별도 접기를 제공 |

**작성 기준**

1. `span`을 블록처럼 보이게 하려면 필요한 위치에 `display:block`을 둔다. 모양이 비슷해도 `div`로 바꾸면 클래스가 사라질 수 있다. 글을 저장한 뒤 다시 확인한다.
2. `summary`, `details`, `table` 등 의미가 있는 요소는 그 구조를 유지한다. 제목 글자에만 클래스를 쓸 때는 안쪽에 `span`을 넣는다. 표 전용 선택자는 이름만 옮겨도 구조가 맞지 않으면 작동하지 않는다.
3. 편집기에서 자동 생성한 이미지 클래스는 별도 규칙이다. 게시글 본문에서 검증하지 않은 사이트 UI용 이름, 화면 고정 배너, 클릭을 가로채는 덮개는 배포용 예제에서 제외한다.
4. 복사 영역 바깥에 조작법을 둔다. `pe-none`은 장식이 입력을 가로막지 않게 하는 보조 수단이다. 선택 제외나 복사 방지 수단으로 쓰지 않는다.
5. 시험한 56종과 보존 범위는 부록 A-15절·부록 A-16절에 있다. 거기에 나온 이름은 조사 목록이다. 적용할 조합은 위 표와 11-13절·11-14절에서 고른다.

---

<a id="ch07"></a>
## 07. 제작 절차와 글 유형별 구성

**글 유형으로 찾기** · [캐릭터 봇](#sec-7-2-1) · [모듈과 확장 기능](#sec-7-2-2) · [세계관](#sec-7-2-3) · [파생판](#sec-7-2-4) · [튜토리얼](#sec-7-2-5) · [자료 묶음](#sec-7-2-6) · [패치 노트와 공지](#sec-7-2-7)

<a id="sec-7-1"></a>
### 7-1. 제작 규모와 복잡도 · Build Scope and Complexity

Complexity controls content coverage, not mandatory decoration counts.

| Level | Typical size | Design expectation |
|---|---|---|
| Minimal | About one screen | One clear hierarchy; callouts and meta optional |
| Standard | Two to three screens | One coherent family with controlled rhythm changes |
| Full | Four or more screens | One coherent family, richer information flow, two or three supporting motifs |

Do not force a callout, meta strip, or four header types merely to satisfy a quota. Add components when the content needs them.

Within a document, repeated sections SHOULD vary when repetition harms scanning, but repeated forms remain valid when they communicate a repeated content type. Coherence outranks novelty after a direction is selected.

---

<a id="sec-7-2"></a>
### 7-2. 글 유형별 필수 정보 · Content Recipes

Recipes specify necessary information, not visual layouts. Choose the design independently through Sections 8-1–9-2.

<a id="sec-7-2-1"></a>
#### 7-2-1. 캐릭터 봇 · Character Bot

- title, premise, and character identity;
- representative image slots;
- role, personality, setting, and interaction hook;
- first-message or scenario samples;
- usage notes, content notices and an optional selectable prompt with a manual fallback (Section 11-13).
- download/share links and credits.

Common directions: A1 Editorial, A2 Catalog, A3 Archive, A5 Manuscript, GAM-02 Character Select, or a content-derived custom design.

<a id="sec-7-2-2"></a>
#### 7-2-2. 유틸리티 모듈과 확장 기능 · Utility Module or Extension

- one-line purpose and supported environment;
- key features;
- installation steps;
- configuration or toggle matrix;
- before/after screenshots;
- usage examples;
- download, version, and changelog.

Common directions: A1 Editorial, A6 Ticket, A8 Control Panel, TEC-02 Blueprint, or COM-01 Catalog.

<a id="sec-7-2-3"></a>
#### 7-2-3. 세계관과 콘텐츠 안내 · Worldbuilding and Content Notices

- concept and scope;
- setting rules;
- major character or faction sheets;
- content notices and boundaries;
- sample responses;
- installation and required lorebook/regex assets.

Choose a design that matches the world rather than automatically using Dossier.

<a id="sec-7-2-4"></a>
#### 7-2-4. 파생판과 수정판 · Fork or Modified Edition

- original source and author credit;
- compatibility and prerequisites;
- exact changes;
- migration or replacement warnings;
- versioned download;
- changelog.

<a id="sec-7-2-5"></a>
#### 7-2-5. 가이드와 튜토리얼 · Guide or Tutorial

- goal and audience;
- prerequisites;
- numbered procedure;
- code or configuration blocks;
- screenshots or before/after examples;
- troubleshooting and rollback notes;
- result verification.

<a id="sec-7-2-6"></a>
#### 7-2-6. 자료 묶음과 다중 배포 · Asset Pack or Multi-Item Release

- category and item count;
- preview slots;
- naming and format conventions;
- usage/licensing notes;
- download bundle and version;
- individual item notes when needed.

Catalog, Museum Archive, Pinboard, Character Select, and custom collection metaphors are all valid.

<a id="sec-7-2-7"></a>
#### 7-2-7. 패치 노트와 공지 · Patch Notes or Announcement

- version/date;
- short summary as chips or one line (Section 5-12);
- added, changed, fixed, and known issues as applicable;
- migration or breaking-change warning;
- download/update CTA.

Minimal patch notes do not need decorative callouts or multiple header archetypes unless the content benefits.

---

<a id="sec-7-3"></a>
### 7-3. 제작 절차 · Build Procedure

<a id="sec-7-3-1"></a>
#### 7-3-1. HTML 작성 전 · Before HTML

1. Route the task using Section 5-2.
2. Assemble the cumulative brief.
3. Resolve design authority and Visual Ambition independently.
4. Inventory the approved text, filenames, links and versions. Separate private references from publishable content.
5. Derive the content essence, metaphor, information flow, and Design DNA.
6. Decide the first look (Section 5-9); show concepts only in Guided Choice.
7. Create the Scene Plan for Standard or Full work.
8. Select an anchor or safe custom structure.
9. Define all palette and type tokens; run the Source-Less Palette Protocol when no real source exists.
10. Check the palette and staging against the diagnostic questions in Sections 11-2 and 10-1-3.

Do not emit this internal procedure in Final paste-ready mode.

<a id="sec-7-3-2"></a>
#### 7-3-2. HTML 작성 중 · During HTML

- Build the information hierarchy before decoration.
- Use Chapter 06 for inline rules and Section 6-10 for scoped class exceptions. Preserve the tag and ancestor chain. Build static content first.
- Replace every token with a literal safe value.
- Choose the surface before assigning text colors (Section 10-1-7-1). Separate paper, fixed dark bands and theme-aware controls. Pick Section 11-1-1 for a compact pair or Section 10-2-2 for wrapping cards. For a multicolor sentence on fixed paper, set the ink on each run (Section 10-1-7-2).
- Keep content-required repetition consistent.
- Follow the Scene Plan; create purposeful contrast between different information roles and preserve repeated forms for repeated content.
- Use Impact Recipes only where they perform a clear visual function.
- Prefer one coherent design family over a collage of unrelated motifs.
- Preserve user-provided links, filenames, labels, and text unless editing them was requested.
- Mark missing images and URLs as placeholders in Draft mode; do not invent real resources.
- State a repeated fact — version, item count, collection date — in as few places as the
  design allows, then verify every remaining occurrence against the source artifact.

<a id="sec-7-3-3"></a>
#### 7-3-3. 붙여넣기 전 정리 · Paste-Ready Cleanup

- remove all HTML comments;
- remove Markdown fences and prose outside the artifact;
- replace all `{TOKENS}`, fake URLs, filenames, and placeholder labels;
- remove empty decorations in copy targets. Outside them, use `&nbsp;` only where a shape needs a non-empty element.
- preserve intentionally empty screenshot cells;
- verify balanced tags and table structure;
- ensure the first and last bytes belong to the requested HTML payload.

---

<a id="ch08"></a>
## 08. 디자인 설계 및 비교 예제

[8-1-1절](#sec-8-1-1)에서 원고의 핵심과 정보 순서를 정한다. [8-2절](#sec-8-2)에서는 같은 원고가 제목의 크기, 재질과 명암에 따라 어떻게 달라지는지 비교한다.

<a id="sec-8-1"></a>
### 8-1. 디자인 설계 원칙 · Design Generation System

<a id="sec-8-1-1"></a>
#### 8-1-1. 콘텐츠부터 설계하는 순서 · Content-First Sequence

Do not start by selecting a named design from the registry.

1. Distill the content into one short essence statement.
2. Derive one or two metaphors from the supplied world, product, or material.
3. Decide the information flow.
4. Define the Design DNA.
5. Compare it with the registry for vocabulary and safe anchor selection.
6. Use an existing, hybrid, or custom direction.

The registry is an inspiration and routing index, not a closed menu.

#### 8-1-2. 디자인을 구성하는 요소 · Design DNA

| Axis | Examples |
|---|---|
| Macro shape | single column, split, catalog, stacked log, cover-and-body |
| Information flow | editorial narrative, procedural, chronological, comparative, collectible |
| Header identity | masthead, accession label, chapter title, status bar, ticket stub |
| Material | flat UI, paper, parchment, cork, terminal glass, metal, broadcast panel |
| Density rhythm | dense, balanced, airy, alternating |
| Typography mood | modern sans, bureaucratic mono, literary serif, display-heavy |
| Signature motif | serial number, frequency, specimen code, quest state, route label |

Design DNA describes and stabilizes a choice. It does not require the result to differ from every existing anchor.

#### 8-1-3. 장면 설계와 의도적인 변화 · Scene Plan and Purposeful Variation

Before a Standard or Full build, assign an impact level to the major information scenes. This is a staging plan, not a decoration quota.

Typical major scenes include:

- Hero or opening identity;
- orientation or premise;
- core value, primary features, or central reveal;
- usage, process, or examples;
- caution, compatibility, or verification;
- download, release, or closing action.

Example:

```text
Scene plan:
1. Hero — loud
2. Orientation — calm
3. Core value — medium
4. Detail folds — calm
5. Download finale — medium or loud
```

The exact rhythm follows Visual Ambition. Restrained may remain calm with one clear medium focus. Designed SHOULD contain an intentional focal scene. Showcase SHOULD contain at least one memorable peak (Section 5-7).

When consecutive major scenes serve different information roles, distinguish them purposefully through one or more meaningful axes: header role, material, width, density, alignment, or impact. Use two axes when a stronger transition improves scanning; do not change axes merely to satisfy a count.

Repeated structures are exempt when repetition communicates sameness. Examples include feature cards of one type, step lists, setting rows, repeated profiles, and same-level collapsible items.

Use three header roles when the content hierarchy needs them:

- **Hero title** — document identity and first impression;
- **Major section title** — primary navigation through the content;
- **Compact subsection label** — local grouping and metadata.

Different colors do not create different header roles when size, placement, and information function remain the same.

**Heading voice.** A major section title is a scanning label, not a slogan. Use a noun
phrase that names what the section contains (`주요 기능`, `설치와 사용`, `다운로드`).

- SHOULD NOT use a verb-sequence or full-sentence heading as a section title
  (`고르고, 다듬고, 채팅에 넣습니다`).
- SHOULD NOT pose a question in the eyebrow that the title immediately answers
  (`무엇을 하는가` above `주요 기능`).
- SHOULD NOT duplicate eyebrow and title (`05 · DOWNLOAD` above `다운로드`); keep one, and
  let the other carry only a number or nothing.
- Persuasive or narrative copy, when the user asks for it, belongs in the hero deck, a
  pull quote, or body text — the parts a reader reads in order, not the labels they skim.
  Without such a request, Section 5-12 applies and no persuasive copy is written.

This applies at every Visual Ambition level. Showcase force comes from scale, material,
spacing, and composition, not from louder heading copy.

#### 8-1-4. 기본 구조를 유지할 기준 · Safe Baseline Protection

Established compatible baseline patterns are always valid regardless of whether their exact composition is verified or pattern-derived. Centered cards, gradient headers, magazine strips, dossiers, terminals, and other established structures must not be rejected merely because they are common.

Use a baseline when the user selects it, when it fits the content, when reliability is important, or when a familiar presentation is desirable. Diversity rules expand available choices; they do not invalidate baseline designs.

If originality was explicitly requested, MAY compare the draft with the nearest reference and introduce one meaningful content-specific variation. If originality was not requested, no structural novelty is mandatory.

When Visual Ambition is Showcase, a safe baseline may remain the foundation but is not the entire staging plan. Add at least one content-derived signature scene or impact move without banning or disguising the baseline.

#### 8-1-5. 통일감과 부분별 변화 · Cohesion and Local Variety

- Keep one dominant design family per post.
- Use no more than two or three supporting motifs in most Full posts.
- A palette micro-adjustment is not structural variety.
- Never degrade readability merely to prove originality.

#### 8-1-6. 전체 윤곽과 명암 배치 · Macro Silhouettes and Mixed-Polarity Staging

Do not default every post to one monolithic dark (or light) bordered box. Pick a macro silhouette that fits the content's physical metaphor before styling individual sections:

| Silhouette | Structural move | Best for | Avoid |
|---|---|---|---|
| **Full-Bleed Frame** | One continuous outer wrapper (`max-width:860–900px`) with clean internal bands | Posters, patch notes, broadcasts | Uniform padding and identical horizontal rules on every section |
| **Double-Mat / Stepped Sheet** | Outer textured/gradient board (`padding:12–16px`) holding an inset contrasting paper or specimen sheet with shadow or inner hairline | Character bots, scrapbooks, archival releases | Low-contrast beige-on-beige mats where outer and inner collapse |
| **Spine-Bound / Index Rail** | Thick structural left spine (`border-left:8–12px solid {ACCENT}`) with quiet horizontal dividers and tight mono section codes | Manuals, utilities, devlogs, technical specs | Combining a heavy spine with heavy all-around card boxes inside |
| **Mixed-Polarity Stage** | Dark atmospheric hero/gallery/code band paired with a light paper reading body inside one shared wrapper | Long guides, bot showcases with screenshots, rich updates | Mixing unrelated accent hues or letting transparent text reach a control (Section 10-1-7-1) |

**Mixed-polarity rule:** A post does not have to stay dark or light from top to bottom. Pairing a dark hero or dark screenshot/code showcase band with a light editorial body using Test 03 A4 for dark text creates immediate scene transition without adding decoration. Keep both poles tied together by one shared `ACCENT` hue, one typographic pairing, and consistent horizontal margins.

---

<a id="sec-8-2"></a>
### 8-2. 하나의 원고로 비교하는 세 가지 디자인 · Contrast Exemplars — One Manuscript, Three Designs

These three compositions use the same manuscript. The v7.2 color adaptations are **pattern-derived** (Section 6-6). Keep paper text separate from dark bands and interactive labels (Section 10-1-7-1).

Shared manuscript (all copy is short, per Section 5-12):

```text
Title: 심야 우편국          Meta: v1.2 · RisuAI 봇 · 편지 3편
Letters: 01 등대지기에게 — 첫 메시지 A / 02 막차 운전사에게 — 첫 메시지 B / 03 보내지 못한 편지 — 숨은 엔딩
CTA: 봇 다운로드 → `{URL}` = the release index, e.g. `.../releases/latest` (Section 10-2-6)
```

#### 8-2-1. 타이포그래피 중심의 야간 호외 · Type-Led — Night Extra Edition

First look: the two-word title at 64px, stacked, white on blue-black, under a thin amber "extra edition" band. Everything else is small and quiet so the title wins.

```html
<div style="max-width:880px;margin:0 auto;background:linear-gradient(180deg,#0b1020,#121a36);border:1px solid #2b3557;color:#d8deef;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="background:linear-gradient(90deg,#f2a541,#ffc163);padding:8px 20px;color:transparent;text-shadow:0 0 0 #1a1206;background-color:rgba(0,0,0,0.004);font-size:11px;font-weight:900;letter-spacing:4px;">호외 · 23:59 · NO.12</div>
  <div style="padding:40px 24px 8px;">
    <div style="font-size:64px;line-height:1.04;font-weight:900;color:#ffffff;letter-spacing:-2px;">심야<br>우편국</div>
    <div style="font-size:12px;letter-spacing:2px;color:#f2a541;font-weight:700;margin-top:18px;">v1.2 · RisuAI 봇 · 편지 3편</div>
  </div>
  <div style="height:2px;margin:26px 24px 0;background:linear-gradient(90deg,#f2a541,rgba(242,165,65,0));font-size:0;line-height:0;">&nbsp;</div>
  <div style="padding:6px 24px 8px;">
    <div style="padding:16px 0;border-bottom:1px solid #2b3557;"><span style="display:inline-block;width:46px;font-size:22px;font-weight:900;color:#f2a541;">01</span><span style="font-size:15px;font-weight:800;color:#ffffff;">등대지기에게</span><span style="font-size:13px;color:#9aa6c6;"> — 첫 메시지 A</span></div>
    <div style="padding:16px 0;border-bottom:1px solid #2b3557;"><span style="display:inline-block;width:46px;font-size:22px;font-weight:900;color:#f2a541;">02</span><span style="font-size:15px;font-weight:800;color:#ffffff;">막차 운전사에게</span><span style="font-size:13px;color:#9aa6c6;"> — 첫 메시지 B</span></div>
    <div style="padding:16px 0;"><span style="display:inline-block;width:46px;font-size:22px;font-weight:900;color:#f2a541;">03</span><span style="font-size:15px;font-weight:800;color:#ffffff;">보내지 못한 편지</span><span style="font-size:13px;color:#9aa6c6;"> — 숨은 엔딩</span></div>
  </div>
  <div style="text-align:center;padding:18px 0 34px;">
    <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:13px 34px;background:linear-gradient(135deg,#121a36,#0b1020);border:2px solid #f2a541;border-radius:4px;"><span style="color:#ffc163;font-size:14px;font-weight:900;letter-spacing:1px;">봇 다운로드 · 새 탭</span></span></a>
  </div>
</div>
```

Principle to take: force from scale contrast and empty space. One accent hue, used only for the band, numbers, and CTA. Wrong for: a manuscript whose title is long (more than about six Hangul characters per line at 64px will wrap badly at 360px) or whose appeal is the art, not the name.

#### 8-2-2. 재질 중심의 편지 봉투 · Material-Led — Envelope Correspondence

First look: a kraft envelope with a postage stamp whose face value is the version, struck by a midnight postmark. The letters are sealed `details` that the reader opens one by one — the closed state is itself a scene.

```html
<div style="max-width:860px;margin:0 auto;padding:12px;background:linear-gradient(160deg,#d8c39b,#c9ae7f);border:1px solid #b39565;font-family:'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif;">
  <div style="background:linear-gradient(175deg,#fffaf0,#f6ecd6);border:2px dashed #b8473b;padding:22px 20px 26px;">
    <div style="text-align:right;">
      <span style="display:inline-block;padding:10px 14px;border:3px dotted #b8473b;background:linear-gradient(180deg,#fdf3e1,#f7e3c4);text-align:center;vertical-align:top;"><span style="display:block;font-size:10px;letter-spacing:3px;color:transparent;text-shadow:0 0 0 #b8473b;background-color:rgba(0,0,0,0.004);">POSTE</span><span style="display:block;font-size:30px;line-height:1.1;font-weight:900;color:transparent;text-shadow:0 0 0 #7a2a22;background-color:rgba(0,0,0,0.004);">v1.2</span></span><span style="display:inline-block;width:66px;height:66px;line-height:66px;margin:30px 0 0 -18px;border:3px double rgba(47,63,110,0.6);border-radius:50%;text-align:center;font-size:11px;font-weight:700;letter-spacing:1px;color:transparent;text-shadow:0 0 0 #2f3f6e;background-color:rgba(0,0,0,0.004);vertical-align:top;">23:59</span>
    </div>
    <div style="font-size:13px;letter-spacing:3px;color:transparent;text-shadow:0 0 0 #8a6a45;background-color:rgba(0,0,0,0.004);margin-top:10px;">FROM. 심야 우편국</div>
    <div style="font-size:40px;line-height:1.2;font-weight:900;color:transparent;text-shadow:0 0 0 #2a1f14;background-color:rgba(0,0,0,0.004);margin-top:6px;">심야 우편국</div>
    <div style="font-size:13px;color:transparent;text-shadow:0 0 0 #6b5438;background-color:rgba(0,0,0,0.004);margin-top:8px;">RisuAI 봇 · 편지 3편</div>
    <div style="margin-top:22px;">
      <details style="margin-bottom:8px;"><summary style="padding:12px 14px;background:linear-gradient(90deg,#493220,#593e2a);border:1px solid #d4bc92;font-size:14px;font-weight:700;color:#fffaf0;">To. 등대지기에게 <span style="display:inline-block;margin-left:5px;font-size:11px;color:#ffe4bb;">봉인 · 열기/닫기</span></summary><div style="padding:12px 14px;border:1px solid #d4bc92;border-top:0;background:linear-gradient(180deg,#fffdf7,#fbf4e4);font-size:14px;color:transparent;text-shadow:0 0 0 #4a3a28;background-color:rgba(0,0,0,0.004);">첫 메시지 A</div></details>
      <details style="margin-bottom:8px;"><summary style="padding:12px 14px;background:linear-gradient(90deg,#493220,#593e2a);border:1px solid #d4bc92;font-size:14px;font-weight:700;color:#fffaf0;">To. 막차 운전사에게 <span style="display:inline-block;margin-left:5px;font-size:11px;color:#ffe4bb;">봉인 · 열기/닫기</span></summary><div style="padding:12px 14px;border:1px solid #d4bc92;border-top:0;background:linear-gradient(180deg,#fffdf7,#fbf4e4);font-size:14px;color:transparent;text-shadow:0 0 0 #4a3a28;background-color:rgba(0,0,0,0.004);">첫 메시지 B</div></details>
      <details><summary style="padding:12px 14px;background:linear-gradient(90deg,#493220,#593e2a);border:1px solid #d4bc92;font-size:14px;font-weight:700;color:#fffaf0;">보내지 못한 편지 <span style="display:inline-block;margin-left:5px;font-size:11px;color:#ffe4bb;">숨은 엔딩 · 열기/닫기</span></summary><div style="padding:12px 14px;border:1px solid #d4bc92;border-top:0;background:linear-gradient(180deg,#fffdf7,#fbf4e4);font-size:14px;color:transparent;text-shadow:0 0 0 #4a3a28;background-color:rgba(0,0,0,0.004);">엔딩 조건은 열어 보기 전까지 비밀</div></details>
    </div>
    <div style="text-align:center;margin-top:24px;">
      <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:12px 30px;background:linear-gradient(135deg,#b8473b,#8e2f27);border-radius:24px;"><span style="color:#fff6ea;font-size:14px;font-weight:800;">봇 다운로드 · 새 탭</span></span></a>
    </div>
  </div>
</div>
```

Principle to take: the metaphor's physical objects carry the metadata (the stamp is the version, the postmark is the time, the seal is the fold). A dark title strip keeps each label separate from the light paper. For theme-aware titles use Section 11-1-2. Wrong for: patch notes or utilities where the reader wants to scan, not open things; and never hide install steps or warnings inside a closed `details`.

#### 8-2-3. 명암과 질감을 살린 심야 인쇄 자료집 · Mixed-Polarity & Tactile Craft — Midnight Print Dossier

First look: a dark indigo poster cap framed by viewfinder marks and a hard-stop color bar, opening straight onto a warm-paper ledger with hanging-indent rows and a hard-offset print CTA. Serif display + Sans body + Mono serials.

```html
<div style="max-width:860px;margin:0 auto;border:2px solid #161b2e;box-shadow:6px 6px 0 #161b2e;background:linear-gradient(180deg,#fcfaf4,#f5f0e6);font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="height:5px;background:linear-gradient(90deg,#e0523c 0%,#e0523c 34%,#f2b138 34%,#f2b138 68%,#38bdf8 68%,#38bdf8 100%);font-size:0;line-height:0;">&nbsp;</div>
  <div style="padding:16px 22px 26px;background:linear-gradient(165deg,#12172a,#1c2440);color:#eef2fb;">
    <div style="display:table;width:100%;">
      <div style="display:table-cell;width:60%;vertical-align:middle;font-family:'Consolas','Monaco','Courier New',monospace;font-size:11px;letter-spacing:2px;color:#f2b138;">DISPATCH · NO.12</div>
      <div style="display:table-cell;width:40%;vertical-align:middle;text-align:right;font-family:'Consolas','Monaco','Courier New',monospace;font-size:11px;letter-spacing:1px;color:#9aa8c7;">v1.2 · 23:59</div>
    </div>
    <div style="font-family:'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif;font-size:44px;line-height:1.12;font-weight:900;letter-spacing:-1px;color:#ffffff;margin-top:20px;">심야 우편국</div>
    <div style="margin-top:14px;"><span style="display:inline-block;margin:2px 6px 2px 0;padding:3px 10px;border:1px solid #f2b138;font-size:11px;font-weight:800;color:#f2b138;">RisuAI 봇</span><span style="display:inline-block;margin:2px 6px 2px 0;padding:3px 10px;border:1px solid #526188;font-size:11px;font-weight:700;color:#cfd8ec;">편지 3편</span></div>
  </div>
  <div style="padding:24px 22px 10px;">
    <div style="display:table;width:100%;margin-bottom:14px;">
      <div style="display:table-cell;width:18px;vertical-align:middle;font-size:0;line-height:0;"><span style="display:inline-block;width:10px;height:10px;background:linear-gradient(#e0523c,#e0523c);font-size:0;line-height:0;vertical-align:middle;">&nbsp;</span></div>
      <div style="display:table-cell;width:82px;vertical-align:middle;font-size:13px;font-weight:900;letter-spacing:1px;color:transparent;text-shadow:0 0 0 #161b2e;background-color:rgba(0,0,0,0.004);">수록 편지</div>
      <div style="display:table-cell;vertical-align:middle;"><div style="height:1px;background:linear-gradient(90deg,#161b2e,rgba(22,27,46,0.12));font-size:0;line-height:0;">&nbsp;</div></div>
    </div>
    <div style="display:table;width:100%;padding:12px 0;border-bottom:1px solid #dfd7c7;">
      <div style="display:table-cell;width:54px;vertical-align:top;font-family:'Consolas','Monaco','Courier New',monospace;font-size:15px;font-weight:900;color:transparent;text-shadow:0 0 0 #c23b27;background-color:rgba(0,0,0,0.004);">01</div>
      <div style="display:table-cell;vertical-align:top;font-size:14px;line-height:1.65;color:transparent;text-shadow:0 0 0 #1d2233;background-color:rgba(0,0,0,0.004);"><strong>등대지기에게</strong> <span style="color:transparent;text-shadow:0 0 0 #5c6475;background-color:rgba(0,0,0,0.004);">— 첫 메시지 A</span></div>
    </div>
    <div style="display:table;width:100%;padding:12px 0;border-bottom:1px solid #dfd7c7;">
      <div style="display:table-cell;width:54px;vertical-align:top;font-family:'Consolas','Monaco','Courier New',monospace;font-size:15px;font-weight:900;color:transparent;text-shadow:0 0 0 #c23b27;background-color:rgba(0,0,0,0.004);">02</div>
      <div style="display:table-cell;vertical-align:top;font-size:14px;line-height:1.65;color:transparent;text-shadow:0 0 0 #1d2233;background-color:rgba(0,0,0,0.004);"><strong>막차 운전사에게</strong> <span style="color:transparent;text-shadow:0 0 0 #5c6475;background-color:rgba(0,0,0,0.004);">— 첫 메시지 B</span></div>
    </div>
    <div style="display:table;width:100%;padding:12px 0;">
      <div style="display:table-cell;width:54px;vertical-align:top;font-family:'Consolas','Monaco','Courier New',monospace;font-size:15px;font-weight:900;color:transparent;text-shadow:0 0 0 #c23b27;background-color:rgba(0,0,0,0.004);">03</div>
      <div style="display:table-cell;vertical-align:top;font-size:14px;line-height:1.65;color:transparent;text-shadow:0 0 0 #1d2233;background-color:rgba(0,0,0,0.004);"><strong>보내지 못한 편지</strong> <span style="color:transparent;text-shadow:0 0 0 #5c6475;background-color:rgba(0,0,0,0.004);">— 숨은 엔딩</span></div>
    </div>
  </div>
  <div style="padding:18px 22px 24px;border-top:2px solid #161b2e;background:linear-gradient(180deg,#f3ecde,#eae1ce);text-align:center;">
    <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:12px 32px;background:linear-gradient(135deg,#d6402b,#b02e1c);border:2px solid #161b2e;box-shadow:4px 4px 0 #161b2e;"><span style="color:#ffffff;font-size:14px;font-weight:900;letter-spacing:1px;">봇 다운로드 · 새 탭</span></span></a>
    <div style="font-size:12px;color:transparent;text-shadow:0 0 0 #5c6475;background-color:rgba(0,0,0,0.004);margin-top:12px;">항상 최신 버전 링크</div>
  </div>
</div>
```

Principle to take: dramatic polarity contrast (dark hero cap into bright reading paper), crisp hard-offset shadows (`box-shadow: 6px 6px 0`) instead of muddy blur, and `display:table` hanging-indent rows that never wrap under the index number at 360px. Wrong for: misty horror or dreamy atmospheric pieces where sharp print geometry fights the mood.

#### 8-2-4. 수정 전후의 첫 시선 비교 · Before and After — Who Wins the First Look

The same hero, twice. Before: the update badge is almost as large as the title, so the eye splits. After: only the title's size, line break, and top space change.

```html
<div style="max-width:860px;margin:0 auto;padding:22px 24px;background:linear-gradient(180deg,#0b1020,#121a36);border:1px solid #2b3557;color:#d8deef;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <span style="display:inline-block;padding:6px 14px;background:linear-gradient(90deg,#f2a541,#ffc163);color:transparent;text-shadow:0 0 0 #1a1206;background-color:rgba(0,0,0,0.004);font-size:24px;font-weight:900;">v1.2 업데이트</span>
  <div style="font-size:30px;font-weight:900;color:#ffffff;margin-top:10px;">심야 우편국</div>
</div>
```

```html
<div style="max-width:860px;margin:0 auto;padding:44px 24px 28px;background:linear-gradient(180deg,#0b1020,#121a36);border:1px solid #2b3557;color:#d8deef;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <span style="display:inline-block;padding:3px 10px;border:1px solid #f2a541;border-radius:12px;color:#f2a541;font-size:11px;font-weight:800;letter-spacing:2px;">v1.2 업데이트</span>
  <div style="font-size:60px;line-height:1.04;font-weight:900;color:#ffffff;letter-spacing:-2px;margin-top:16px;">심야<br>우편국</div>
</div>
```

No new CSS was needed. When a draft feels weak, first ask which element is winning the first look and whether it should; resize and re-space before adding effects.

---

<a id="ch09"></a>
## 09. 디자인 유형과 기본 골격

[9-1절](#sec-9-1)에서 원고와 어울리는 유형을 찾고 [9-2절](#sec-9-2)에서 기본 레이아웃을 고른다. 예제에 남은 색상·서체 토큰은 [10-1-4절](#sec-10-1-4)을 참고해 실제 값으로 바꾼다.

<a id="sec-9-1"></a>
### 9-1. 디자인 유형 목록 · Compact Design Registry

The registry describes deltas from the eight anchors in Section 9-2. Entries are not complete templates.

#### 9-1-1. 출판물 · Publication

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| PUB-01 | Newspaper / Broadsheet | A1 | Masthead, issue/date row, ruled columns | Patch notes, long reports |
| PUB-02 | Magazine Feature | A1 | Cover title, meta strip, pull quote | Major introductions |
| PUB-03 | Independent Zine | A1 | Fragmented labels, bold type, mixed rule weight | Personal or experimental work |
| PUB-04 | Cinema Credits | A1 | Centered sequences, scene chapters, wide breathing room | Emotional narrative intros |

#### 9-1-2. 기록물과 기관 문서 · Archive and Institutional

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| ARC-01 | Classified Dossier | A3 | Clearance labels, file codes, redactions | Secret lore, SCP-style material |
| ARC-02 | Museum Archive | A2 | Accession number, curator note, provenance | Characters, artifacts, asset packs |
| ARC-03 | Medical Chart | A3 | Patient ID, findings, diagnosis rows | Clinical or horror concepts |
| ARC-04 | Specimen File | A2 | Taxonomy, condition, observation notes | Creatures, items, worldbuilding |

#### 9-1-3. 기술과 시스템 · Technical and System

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| TEC-01 | Terminal / Console | A4 | Prompt lines, timestamps, phosphor identity | Logs, code, technical fiction |
| TEC-02 | Blueprint Sheet | A8 | Coordinate labels, cyan rules, process blocks | Architecture and module explanations |
| TEC-03 | Control Panel | A8 | Status lamps, metric cells, operation groups | Utilities and toggles |
| TEC-04 | Operating System Window | A8 | Title bars, file rows, system notices | Extensions and software intros |

#### 9-1-4. 방송과 정보 · Broadcast and Information

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| BRD-01 | News Broadcast | A7 | Channel ID, headline band, lower-third rows | Announcements and summaries |
| BRD-02 | Emergency Bulletin | A7 | Severity band, action list, timestamp | Breaking changes and warnings |
| BRD-03 | Radio Intercept | A4 | Frequency, signal state, transcript log | Mystery, military, sci-fi |
| BRD-04 | Weather / Status Board | A7 | Region cells, condition labels, forecast strip | Multi-state summaries |

#### 9-1-5. 상업과 유통 · Commercial and Distribution

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| COM-01 | Product Catalog | A2 | Category cards, SKU/version, feature rows | Asset packs and multi-item releases |
| COM-02 | Auction Listing | A2 | Lot number, provenance, bid/status block | Relics, characters, collectible concepts |
| COM-03 | Ticket / Boarding Pass | A6 | Serial, perforation-like dashed split, stub CTA | Downloads and events |
| COM-04 | Classified Advertisement | A1 | Compact offer, price/version, contact CTA | Small releases and playful intros |

#### 9-1-6. 서사와 기록 · Narrative and Log

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| NAR-01 | Field Journal | A5 | Date/place headings, observation entries | Exploration and character diaries |
| NAR-02 | Mythic Manuscript | A5 | Chapter ornaments, relic terminology, framed excerpts | Fantasy and legend |
| NAR-03 | Expedition Log | A4 | Day markers, coordinates, supply/status rows | Journey or survival narratives |
| NAR-04 | Case Notes | A3 | Evidence numbers, interview extracts, conclusions | Mystery and investigative content |

#### 9-1-7. 게임과 진행도 · Game and Progress

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| GAM-01 | Quest Log | A3 | Objective state, reward, expandable steps | Interactive scenarios and guides |
| GAM-02 | Character Select | A2 | Roster cards, role tags, selected profile | Multi-character bots |
| GAM-03 | Achievement Board | A2 | Badge state, requirement, completion note | Feature and milestone lists |
| GAM-04 | Crafting Recipe | A8 | Ingredient/result split, numbered process | Tutorials and combination systems |

#### 9-1-8. 소재와 공예 · Material and Craft

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| MAT-01 | Pinboard | A2 | Cork wrapper, pinned cream notes | Casual rosters and shared assets |
| MAT-02 | Scrapbook | A5 | Paper layers, caption strips, keepsake rhythm | Memories and slice-of-life themes |
| MAT-03 | Parchment Codex | A5 | Warm dark paper, inset depth, chapter marks | Mythic or historical content |
| MAT-04 | Metal Plaque | A8 | Sharp borders, engraved text-shadow, serial plate | Industrial and military themes |

#### 9-1-9. 소셜 미디어와 대화 · Social and Communication

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| SOC-01 | Chat Log | A4 | Speaker labels, timestamps, alternating messages | Dialogue and samples |
| SOC-02 | Social Feed | A2 | Profile meta, post cards, reaction summary | Modern character presentation |
| SOC-03 | Email Thread | A3 | From/to/subject fields, quoted replies | Technical or narrative exchanges |
| SOC-04 | Community Profile | A2 | Handle, badges, activity and link blocks | Creator or character profiles |

#### 9-1-10. 의식과 판타지 · Ceremonial and Fantasy

| ID | Direction | Anchor | Signature delta | Best for |
|---|---|---|---|---|
| CER-01 | Tarot Record | A5 | Arcana number, upright/reversed meanings | Symbolic characters and lore |
| CER-02 | Relic Catalog | A2 | Rarity, origin, effect, warning | Items and fantasy assets |
| CER-03 | Theater Program | A1 | Act list, cast, intermission dividers | Ensemble casts and narrative modules |
| CER-04 | Invitation / Proclamation | A5 | Addressee, occasion, seal-like motif | Events and formal releases |

#### 9-1-11. 맞춤형과 혼합형 · Custom and Hybrid Directions

The registry is not exhaustive. A custom direction is valid when its Design DNA can be implemented with Chapter 06 vocabulary. Name hybrids by the content metaphor rather than merely joining two registry labels.

Examples:

```text
After-Hours Attendance Ledger = ARC-04 structure + NAR-01 rhythm + school record motif
Hadal Observation Broadcast = BRD-01 structure + TEC-02 rules + depth/frequency motif
Dream Auction Catalogue = COM-02 structure + CER-01 typography + memory-lot numbering
```

These are concept formulas, not verified finished skeletons.

---

<a id="sec-9-2"></a>
### 9-2. 기본 레이아웃 8종 · Anchor Skeleton Library

The eight anchors are sanitizer-aware structures, not mandatory visual templates. Replace tokens from Section 10-1, adapt content order, and keep the selected Design DNA coherent.

**색상 토큰 적용** · 9-2절과 11-1절의 일반 `color:{TEXT}`·`color:{HEADING}` 등은 짙은 바탕에 밝은 글자를 쓰는 경우의 표기다. 고정된 밝은 바탕으로 바꿀 때는 색 값만 교체하지 않는다. 9-2-5절처럼 해당 글자의 `color`를 투명으로 바꾸고 글자색 토큰을 `text-shadow:0 0 0 {TEXT}`에 넣은 뒤 10-1-7-1절의 배경색 보정을 붙인다. 테마색을 따를 때는 고정 바탕과 글자색 선언을 함께 뺀다. 링크·접기 제목은 각각 11-1-6절·11-1-2절을 확인한다.

#### 9-2-1. A1 — 출판물 · Editorial / Publication

**Status:** pattern-derived composition. Its gradient, border, and inline-style primitives are source-backed where listed in [EV-ARCA-ALLOW-001], but the complete anchor has not been field-verified as a unit.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(160deg,{BG},{SURFACE},{BG});color:{TEXT};font-family:{FONT_BODY};border:1px solid {BORDER};">
  <div style="padding:36px 28px 30px;text-align:center;border-bottom:3px double {BORDER};">
    <div style="font-size:11px;letter-spacing:5px;color:{META};font-weight:700;">ISSUE · DATE · CATEGORY</div>
    <div style="font-size:34px;line-height:1.2;font-weight:900;color:{HEADING};margin-top:12px;">Publication Title</div>
    <div style="margin-top:16px;"><span style="display:inline-block;margin:3px;padding:4px 11px;border:1px solid {BORDER};border-radius:12px;font-size:12px;color:{META};">v1.0</span><span style="display:inline-block;margin:3px;padding:4px 11px;border:1px solid {BORDER};border-radius:12px;font-size:12px;color:{META};">CHIP</span></div>
  </div>
  <div style="padding:28px;line-height:1.9;font-size:14px;background:linear-gradient(180deg,{SURFACE},{BG});">
    Main editorial content
  </div>
</div>
```

Useful deltas: masthead rules, issue metadata, two-column table-cell body, centered cinema-credit sequence, or bold zine labels.

#### 9-2-2. A2 — 카탈로그와 카드 격자 · Catalog / Card Grid

**Status:** pattern-derived pending an evidence record for the complete card grid.

```html
<div style="max-width:900px;margin:0 auto;padding:22px 14px;background:linear-gradient(160deg,{BG},{SURFACE});color:{TEXT};font-family:{FONT_BODY};">
  <div style="font-size:24px;font-weight:900;color:{HEADING};margin-bottom:16px;">Catalog Title</div>
  <table style="width:100%;border-collapse:separate;border-spacing:14px 0;border:0;">
    <tbody>
      <tr style="border:0;">
        <td style="width:50%;vertical-align:top;padding:18px;background:linear-gradient(160deg,{CARD_A},{SURFACE});border:1px solid {BORDER_A};">
          <div style="font-size:16px;font-weight:800;color:{HEADING};">Item A</div>
          <div style="font-size:13px;line-height:1.75;color:{TEXT};margin-top:8px;">Description</div>
        </td>
        <td style="width:50%;vertical-align:top;padding:18px;background:linear-gradient(160deg,{CARD_B},{SURFACE});border:1px solid {BORDER_B};">
          <div style="font-size:16px;font-weight:800;color:{HEADING};">Item B</div>
          <div style="font-size:13px;line-height:1.75;color:{TEXT};margin-top:8px;">Description</div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

Each cell MUST declare its own border. Do not replace the cell border with an inset shadow. On mobile, use two text cards per row at most.

For a 2×2 catalog, prefer two separate one-row tables instead of adding complex spacer cells or nested grids. Use three-column rows only for compact metadata or very short catalog labels.

#### 9-2-3. A3 — 자료철과 기록 보관소 · Dossier / Archive

**Status:** pattern-derived composition. Do not promote the full dossier or its fixed split from primitive-level evidence.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(160deg,{BG},{SURFACE});border:2px solid {BORDER};color:{TEXT};font-family:{FONT_BODY};">
  <div style="display:table;width:100%;border-bottom:1px solid {BORDER};">
    <div style="display:table-cell;width:68%;vertical-align:middle;padding:20px 24px;">
      <div style="font-size:10px;letter-spacing:4px;color:{META};font-family:{FONT_MONO};">FILE / {SERIAL}</div>
      <div style="font-size:25px;font-weight:900;color:{HEADING};margin-top:6px;">Record Title</div>
    </div>
    <div style="display:table-cell;width:32%;vertical-align:middle;padding:20px;text-align:right;border-left:1px solid {BORDER};">
      <span style="display:inline-block;padding:5px 9px;border:1px solid {ACCENT};color:{ACCENT};font-size:10px;font-weight:800;letter-spacing:2px;">STATUS</span>
    </div>
  </div>
  <div style="padding:22px 24px;font-size:14px;line-height:1.85;background:linear-gradient(180deg,{SURFACE},{BG});">Record body</div>
</div>
```

Specialize through field names and information flow rather than defaulting every archive to red `CLASSIFIED` labels.

At roughly 360px, use a vertical dossier header when the title, serial, or status label is long. Keep the 68/32 split only when the narrow cell contains a short status token and both cells remain readable after padding.

#### 9-2-4. A4 — 터미널과 순차 기록 · Terminal / Sequential Log

**Status:** pattern-derived composition using source-backed gradient and shadow primitives [EV-ARCA-ALLOW-001]. The complete log layout is not independently verified.

```html
<div style="max-width:900px;margin:0 auto;padding:20px 22px;background:linear-gradient(180deg,{TERMINAL_TOP},{TERMINAL_BOTTOM});border:1px solid {BORDER};box-shadow:inset 0 0 30px rgba(0,0,0,0.45);color:{TEXT};font-family:{FONT_MONO};">
  <div style="font-size:10px;letter-spacing:3px;color:{META};border-bottom:1px solid {BORDER};padding-bottom:10px;">SESSION · {SERIAL} · ACTIVE</div>
  <div style="font-size:13px;line-height:1.9;margin-top:14px;">
    <span style="color:{ACCENT};">00:01</span> First log entry<br>
    <span style="color:{ACCENT};">00:02</span> Second log entry<br>
    <span style="color:{META};">00:03</span> Muted system note
  </div>
</div>
```

Terminal identity may use green, amber, cyan, white, or another source-derived hue. Green is not mandatory.

#### 9-2-5. A5 — 원고와 종이 · Manuscript / Paper

**Status:** pattern-derived composition. Individual gradients and shadow layers may be source-backed [EV-ARCA-ALLOW-001], but the named paper material and complete anchor require exact-pattern evidence.

```html
<div style="max-width:820px;margin:0 auto;padding:34px 30px;background:linear-gradient(170deg,{PAPER_LIGHT},{PAPER_MID});border:1px solid {PAPER_BORDER};box-shadow:0 9px 18px rgba(50,32,10,0.28),inset 0 0 30px rgba(90,60,25,0.08);color:transparent;text-shadow:0 0 0 {INK};font-family:{FONT_SERIF};background-color:rgba(0,0,0,0.004);">
  <div style="text-align:center;border-top:1px solid {INK_MUTED};border-bottom:1px solid {INK_MUTED};padding:18px 12px;">
    <div style="font-size:11px;letter-spacing:4px;color:transparent;text-shadow:0 0 0 {INK_MUTED};background-color:rgba(0,0,0,0.004);">CHAPTER · RECORD · DATE</div>
    <div style="font-size:29px;font-weight:900;color:transparent;text-shadow:0 0 0 {INK};margin-top:8px;background-color:rgba(0,0,0,0.004);">Manuscript Title</div>
  </div>
  <div style="font-size:15px;line-height:2;color:transparent;text-shadow:0 0 0 {INK};padding:26px 4px 4px;background-color:rgba(0,0,0,0.004);">Manuscript body</div>
</div>
```

Choose ink for its contrast against the paper. Use Test 03 A4 on this fixed light surface (Section 10-1-7-1). Recheck the finished palette in each reading view.

#### 9-2-6. A6 — 절취선이 있는 티켓 · Split Ticket

**Status:** pattern-derived from allowed table-cell, dashed-border, and CTA vocabulary. The complete composition and fixed split are unverified.

```html
<div style="max-width:860px;margin:0 auto;background:linear-gradient(135deg,{SURFACE},{BG});border:1px solid {BORDER};color:{TEXT};font-family:{FONT_BODY};">
  <div style="display:table;width:100%;">
    <div style="display:table-cell;width:68%;vertical-align:middle;padding:24px 16px;">
      <div style="font-size:10px;letter-spacing:4px;color:{META};">ADMIT / DOWNLOAD / RELEASE</div>
      <div style="font-size:25px;font-weight:900;color:{HEADING};margin-top:8px;">Ticket Title</div>
      <div style="font-size:13px;line-height:1.75;color:{TEXT};margin-top:10px;">One line: what the reader gets</div>
    </div>
    <div style="display:table-cell;width:32%;vertical-align:middle;padding:22px 14px;text-align:center;border-left:2px dashed {BORDER};">
      <div style="font-size:10px;color:{META};letter-spacing:2px;">SERIAL</div>
      <div style="font-size:16px;color:{HEADING};font-weight:800;margin:7px 0 12px;">{SERIAL}</div>
      <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:10px 18px;background:linear-gradient(135deg,{ACCENT},{ACCENT_DARK});border-radius:6px;color:{CTA_TEXT};font-weight:800;">OPEN · 새 탭</span></a>
    </div>
  </div>
</div>
```

For long body copy on narrow screens, use a vertical ticket variant rather than preserving the split at all costs.

#### 9-2-7. A7 — 방송과 현황판 · Broadcast / Status Board

**Status:** pattern-derived from allowed bands, tables, and callout vocabulary; the complete composition is unverified.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(160deg,{BG},{SURFACE});border:1px solid {BORDER};color:{TEXT};font-family:{FONT_BODY};">
  <div style="background:linear-gradient(90deg,{ACCENT_DARK},{ACCENT});padding:10px 18px;color:{CTA_TEXT};font-size:11px;font-weight:900;letter-spacing:3px;">CHANNEL · STATUS · LIVE</div>
  <div style="padding:26px 24px;border-bottom:1px solid {BORDER};">
    <div style="font-size:30px;line-height:1.25;font-weight:900;color:{HEADING};">Primary Headline</div>
    <div style="font-size:14px;line-height:1.8;color:{TEXT};margin-top:10px;">One line: what changed</div>
  </div>
  <div style="display:table;width:100%;">
    <div style="display:table-cell;width:50%;padding:16px 20px;border-right:1px solid {BORDER};color:{TEXT};">STATUS A</div>
    <div style="display:table-cell;width:50%;padding:16px 20px;color:{TEXT};">STATUS B</div>
  </div>
</div>
```

Use saturated breaking-news bands sparingly. The broadcast family may also be calm, archival, or monochrome.

#### 9-2-8. A8 — 기술 제어판 · Technical Control Panel

**Status:** pattern-derived from allowed tables, borders, inline blocks, and shadows; the complete composition is unverified.

```html
<div style="max-width:900px;margin:0 auto;padding:22px;background:linear-gradient(160deg,{BG},{SURFACE});border:2px solid {BORDER};color:{TEXT};font-family:{FONT_MONO};">
  <div style="display:table;width:100%;border-bottom:1px solid {BORDER};padding-bottom:14px;">
    <div style="display:table-cell;vertical-align:middle;font-size:18px;font-weight:900;color:{HEADING};">SYSTEM PANEL</div>
    <div style="display:table-cell;vertical-align:middle;text-align:right;">
      <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:linear-gradient({STATUS_OK},{STATUS_OK});box-shadow:0 0 8px {STATUS_OK};font-size:0;line-height:0;">&nbsp;</span>
      <span style="font-size:10px;color:{META};margin-left:8px;">ONLINE</span>
    </div>
  </div>
  <table style="width:100%;border-collapse:collapse;border:0;margin-top:16px;">
    <tbody>
      <tr style="border:0;">
        <th style="width:28%;text-align:left;padding:10px 12px;border:1px solid {BORDER};color:{META};font-size:11px;">INPUT</th>
        <td style="padding:10px 12px;border:1px solid {BORDER};color:{TEXT};font-size:13px;">Value or explanation</td>
      </tr>
      <tr style="border:0;">
        <th style="text-align:left;padding:10px 12px;border:1px solid {BORDER};color:{META};font-size:11px;">OUTPUT</th>
        <td style="padding:10px 12px;border:1px solid {BORDER};color:{TEXT};font-size:13px;">Result or status</td>
      </tr>
    </tbody>
  </table>
</div>
```

Status lamps require content such as `&nbsp;` so the editor does not remove the decorative element.

---

<a id="ch10"></a>
## 10. 색상·서체·모바일 대응

| 확인할 것 | 바로가기 |
|---|---|
| 바탕과 글자색 | [10-1-7-1절](#sec-10-1-7-1) 테마색과 고정색 · [10-1-7-2절](#sec-10-1-7-2) 강조색이 달라질 때 |
| 한글과 기호 | [6-9절](#sec-6-9) 줄바꿈 · [10-1-9절](#sec-10-1-9) 글꼴 · [10-1-10절](#sec-10-1-10) 기호 |
| 작은 화면의 배치 | [10-2-2절](#sec-10-2-2) 카드 줄바꿈 · [10-2-3절](#sec-10-2-3) 창 너비에 따른 전환 · [10-2-4절](#sec-10-2-4) 두 칸 유지 |
| 읽기와 조작 | [10-2-5절](#sec-10-2-5) 글자와 간격 · [10-2-6절](#sec-10-2-6) 링크 · [10-2-7절](#sec-10-2-7) 이미지 · [10-2-8절](#sec-10-2-8) 색 이외의 단서 |

<a id="sec-10-1"></a>
### 10-1. 색상·서체·재질 설정값 · Palette, Type, and Material Tokens

#### 10-1-1. 자료에서 색상 추출하기 · Palette Derivation

Derive each post palette from supplied material instead of copying a complete example palette.

Source priority:

1. representative character art, screenshots, or background art;
2. logo and established brand colors;
3. setting objects and material metaphors;
4. genre convention when no stronger source exists.

Record the source in the cumulative brief. In Delegated Design mode, the model may select the most representative source and proceed.

Genre labels are weak evidence, not palette sources. `Editorial`, `fantasy`, `premium`, or `technical` does not by itself justify beige, gold, neon, cyan, or any other habitual palette.

#### 10-1-2. 색상 자료가 없을 때 · Source-Less Palette Protocol

When the content has no natural color source, do not commit to the first genre cliché. Take the color from the metaphor's physical material instead: a night post office gives sodium-lamp amber on blue-black; a school ledger gives ruled-paper blue and red correction ink; a deep-sea log gives pressure-gauge green.

- write literal colors for `BG / SURFACE / TEXT / BORDER / ACCENT`;
- if the first palette reads as a genre cliché or fails Section 10-1-3, try one alternative with a different lightness structure (dark base vs light base), not only a different hue;
- no palette becomes a permanent default for future unrelated work.

#### 10-1-3. 배색 점검 · Palette Quality Gate

Before selecting or praising a palette, check the rendered result when rendering is available and otherwise inspect the concrete role values:

- Is the palette derived from a real source rather than a genre cliché?
- Do background, surface, text, border, and accent have visibly separated roles?
- Are several warm neutrals collapsing into one muddy beige or brown field?
- Is the entire design trapped in middle lightness without a clear dark, light, and focal relationship?
- Does the accent create a real focal contrast instead of behaving like another muted surface color?
- Do heading, body, border, and CTA colors follow one coherent temperature and hue logic?
- If the palette is restrained, do scale, spacing, typography, material contrast, or composition provide sufficient force?

Do not call a palette refined merely because every color is muted. Low saturation is a valid choice, not proof of quality.

**Luxury trope guard:** ivory, serif type, wide letter-spacing, gold, burgundy, and rust do not make a design premium by themselves. Do not label a direction `luxury`, `high-end`, `premium`, or `most polished` until its rendered composition, Korean typography fallback, palette balance, and first viewport have been visually inspected. If rendering is unavailable, describe the intended direction without certifying aesthetic superiority.

<a id="sec-10-1-4"></a>
#### 10-1-4. 기본 토큰의 역할 · Core Token Roles

| Token | Role |
|---|---|
| `BG` | Page or anchor base |
| `SURFACE` | Panels and secondary planes |
| `CARD_A`, `CARD_B` | Optional card surfaces |
| `BORDER`, `BORDER_A`, `BORDER_B` | Structural separation |
| `HEADING` | Primary titles |
| `TEXT` | Body copy |
| `META` | Timestamps, labels, secondary information |
| `ACCENT` | Main signal color |
| `ACCENT_DARK` | Gradient partner or deeper accent |
| `CTA_TEXT` | Text on accent-filled controls |
| `STATUS_OK` | Explicit positive state only |

For light paper designs also define `PAPER_LIGHT`, `PAPER_MID`, `PAPER_BORDER`, `INK`, and `INK_MUTED`.

For code or terminal surfaces define `TERMINAL_TOP`, `TERMINAL_BOTTOM`, `CODE_TOP`, `CODE_BOTTOM`, and `CODE_TEXT` as needed.

#### 10-1-5. 대비와 정보 위계 · Contrast and Hierarchy

- Body text SHOULD reach at least 4.5:1 contrast against its immediate surface when a contrast tool is available.
- Large display text SHOULD reach at least 3:1.
- Do not use `ACCENT` for multi-sentence body prose merely to make the page colorful.
- `META` must remain readable; muted does not mean nearly invisible.
- `CTA_TEXT` must work against both ends of its gradient.
- A restrained or desaturated accent is valid when it suits the source. Do not force a saturation threshold that contradicts the intended mood.
- `ACCENT_DARK` may share the main hue for a smooth gradient, but an intentional multi-hue gradient is also valid. Judge contrast and purpose rather than enforcing an arbitrary hue-distance gate.

3차 A4는 실제로 보이는 `text-shadow` 색과 바로 뒤의 종이색을 대조한다. `color:transparent`만 읽는 도구로 표시 상태를 판정하지 않는다. 그림자가 없는 환경에서의 가독성은 별도 확인한다.

The familiar 60/30/10 ratio is a composition heuristic, not a measurable build blocker:

- roughly 60% background and surfaces;
- roughly 30% text and neutral information;
- roughly 10% accents, CTAs, and signals.

**Anti-Bland diagnosis.** Use these numbers to diagnose a palette that already reads washed-out, not as a gate on the first idea. An all-black poster, a page half covered by one vermilion, or a monochrome archive are valid when the content asks for them.

- Washed-out symptom: the main `ACCENT` is under roughly HSL saturation 55% and does not catch the eye. Fix: raise saturation or give the accent more contrast with its surface.
- Flat symptom: `BG` and `ACCENT` differ in lightness by less than about 40 points. Fix: push one toward light or dark.
- Muddy symptom: every color sits near L 40–60%, or everything is under 40% saturation (Section 10-1-3). Fix: anchor one clearly dark and one clearly light role.
- A deliberately quiet palette must earn its force elsewhere (scale, spacing, typography, material, composition).

**Known conflict pairs** (produce fluorescent fatigue or a dated look unless the effect is intentional): lime + cyan; violet + saturated red; magenta + gold. For a single-hue neon identity, keep every supporting color a neutral gray step.

#### 10-1-6. 색상 수와 여러 색의 조합 · Palette Multiplicity and Multi-Hue Strategy

| Mode | Definition | Typical use |
|---|---|---|
| Monochrome | One accent family plus neutrals | Minimal, archival, terminal |
| Dual-tone | Main accent plus one controlled secondary hue | General-purpose hierarchy — the recommended default when the content has more than one information role |
| Triadic | Three meaning-assigned hues | Rosters, game UI, multi-category catalogs |

When the content carries hierarchy, categories, or rhythm, consider Dual-tone or Triadic instead of defaulting to one hue; a single accent is a choice, not a fallback. Do not exceed three accent hues — four or more almost always reads as scatter outside fashion or children's content.

**Hue relationship (how the tones relate):**

| Relationship | Hue distance | Effect |
|---|---|---|
| Analogous | 30–60° | Soft gradation; emphasis inside one mood |
| Split-complementary | 150–210° | Balanced contrast; general recommendation for Dual-tone |
| Complementary | ~180° | Strongest contrast; use for one impact scene per post |
| Triadic | ~120° spacing | Strong categorical separation; catalogs and game UI |

**Sub-accent placement.** `ACCENT2` must not erode the main accent's territory:

- Valid: one designated category or section; one data series inside a table; the far stop of a divider gradient; a confined glyph or icon role.
- Invalid: body prose (same rule as `ACCENT`); the main heading position; scattered use across unrelated components.

**Accent territory.** In a typical post the accents together stay near the ~10% share of Section 10-1-5, with `ACCENT2` and `ACCENT3` smaller than the main accent. A deliberate color-field design (a half-page vermilion band, a full black poster) may exceed this; the test is whether the reader still knows where to look first.

For Triadic, assign each hue a stated meaning before writing HTML (main / category A / category B). Three hues without meanings is decoration scatter, not a palette. Concrete calibration: Section 11-3 baselines B6 (Dual-tone analogous) and B7 (Triadic catalog).

#### 10-1-7. 어두운 바탕과 밝은 바탕 · Dark and Light Bases

**Dark base guidance:**

- use a near-black colored background rather than pure black when the source permits;
- keep body text comfortably bright without making every label white;
- reserve the brightest color for headings, selected states, and CTAs;
- test glow against actual body copy density.

**Light base guidance:**

- choose ink by contrast on the actual paper. Warm hues, navy and gray all failed as standalone fixes in app dark mode [AR72-01].
- prefer a subtle gradient paper surface when flat backgrounds are theme-sensitive;
- include a light-theme optimization notice only when the final result genuinely depends on light mode;
- verify both themes after paste instead of assuming an HTML entity or inline color defeats every client override.

**Mixed-polarity guidance (dark + light in one post):**

- follow the mixed-polarity rule in Section 8-1-6;
- apply Test 03 A4 locally to dark text on light paper. Keep dark bands and theme-aware controls outside transparent-text ancestors (Section 10-1-7-1).

<a id="sec-10-1-7-1"></a>
##### 10-1-7-1. 밝은 바탕에서 글자색을 정하는 법 [AR72-01, AR72-02, AR72-03]

**먼저 바탕을 정한다.** 보통의 노트와 안내문은 사이트의 글자색을 물려받는다. 흰 종이나 크림색 카드처럼 바탕색 자체가 디자인에 필요할 때만 3차 A4 조합을 쓴다. 여기서 A4는 시험 번호다. 9-2-4절의 터미널 골격과 구별한다.

| 글자가 놓이는 곳 | 권장 방식 | 확인할 점 |
|---|---|---|
| 사이트 본문, 일반 노트, 접기 제목 | 글자색 생략 + 필요할 때만 반투명 회색 바탕 | 조상에 고정색·투명 글자·그림자가 없어야 테마색이 이어진다 |
| 고정된 밝은 바탕, 어두운 글자 | 불투명한 밝은 그라데이션 + 3차 A4 | 글자마다 필요한 색을 `text-shadow`에 넣는다. 실제 `color`는 투명하다 |
| 고정된 짙은 바탕, 밝은 글자 | 일반 `color`와 충분한 대비 | 상위 A4의 그림자가 따라오지 않도록 밝은 구역과 분리한다 |
| 크림 종이 위의 짧은 흰 제목 | 짙은 띠가 글자 전체를 받치게 한다(2차 B7) | 긴 제목과 줄바꿈까지 띠 안에 드는지 확인한다. 필요하면 띠를 전폭으로 넓힌다 |

**① 테마색 상속 · 기본값** [AR72-01 E2, AR72-02 B8, AR72-03 D1]

```html
<div style="padding:10px 12px;border:1px solid rgba(128,128,128,0.42);border-radius:5px;background:rgba(128,128,128,0.10);font-size:15px;line-height:1.8;">창가에서 두 번째 자리에 앉았다.</div>
```

밝은 테마에서는 어두운 글자, 어두운 테마에서는 밝은 글자가 보이게 한다. 선이 글자색을 따라야 하면 `border-left:4px solid currentColor`를 쓸 수 있다. 부모에 흰 종이가 남아 있으면 자식의 `color`만 지워도 흰 글자가 흰 바탕에 묻힐 수 있다. 이때는 바탕과 글자색을 함께 전환한다.

**② 고정된 흰 바탕 · 3차 A4** [AR72-03 A4, B2]

```html
<div style="font-size:16px;font-weight:700;text-align:center;line-height:34px;border-left:8px solid #164a84;background:linear-gradient(#fff,#fff);color:transparent;text-shadow:0 0 0 #164a84;background-color:rgba(0,0,0,0.004);">■ 한글 Aa 12</div>
```

- `background:linear-gradient(#fff,#fff)`가 흰 종이를 그린다. 크림색은 두 색을 모두 `#fff8e6`으로 바꾼다. 그라데이션 양쪽과 줄이 늘어난 영역까지 글자 뒤를 덮어야 한다.
- `color:transparent`로 글자를 투명하게 하고 `text-shadow:0 0 0 #164a84`로 같은 자리에 파란 글자 모양을 그린다. 세 숫자는 각각 가로 이동, 세로 이동, 흐림 반경이다. 본문용 검정은 `#202020`, 갈색은 `#744327`을 시험했다.
- `background-color:rgba(0,0,0,0.004)`는 같은 요소의 `background` 단축 선언 **뒤**에 쓴다. 뒤에서 `background`를 다시 쓰면 보정이 초기화된다. 기존 단색·반투명 배경 위에 이 속성을 덮어쓰면 기존 배경색이 바뀐다. 종이와 글자를 분리할 때는 아래 예제처럼 구성한다.
- 왼쪽 선과 ■는 비교용이다. 실제 글에서는 빼도 된다. `currentColor`는 보이는 그림자색을 따르지 않는다. 투명한 요소 안의 선·아이콘에는 별도 색을 지정하거나 해당 요소를 바깥으로 옮긴다.

**③ 같은 색은 상속하고, 다른 색은 해당 구절에서 바꾼다** [AR72-03 C3–C6]

```html
<div style="padding:10px 12px;background:linear-gradient(#fff8e6,#fff8e6);">
  <div style="font-size:19px;font-weight:700;margin-bottom:4px;color:transparent;text-shadow:0 0 0 #164a84;background-color:rgba(0,0,0,0.004);">오래된 기차표</div>
  <div style="font-size:15px;line-height:1.8;color:transparent;text-shadow:0 0 0 #744327;background-color:rgba(0,0,0,0.004);">도착역 아래에는 누군가 연필로 동그라미를 그려 두었다.</div>
</div>
```

```html
<div style="padding:10px 12px;font-size:15px;line-height:1.8;background:linear-gradient(#fff,#fff);color:transparent;text-shadow:0 0 0 #202020;background-color:rgba(0,0,0,0.004);">기차표에는 <span style="font-weight:700;color:transparent;text-shadow:0 0 0 #164a84;background-color:rgba(0,0,0,0.004);">12월 25일</span>과 <span style="font-weight:700;color:transparent;text-shadow:0 0 0 #744327;background-color:rgba(0,0,0,0.004);">오후 4시</span>가 적혀 있었다.</div>
```

같은 색의 일반 `div`와 `span`은 C4처럼 안쪽에 색을 다시 선언하지 않아도 읽혔다. 다른 색으로 강조할 때는 C6처럼 해당 `span`에 세 선언을 함께 둔다. 새 `color`만 지정하면 이전 그림자가 남을 수 있다. 링크, 사이트 클래스, `pre`, 표, 다른 글자 효과가 섞인 구조는 따로 확인한다.

**적용 경계**

- `summary`의 기본 삼각형이 필요하면 제목을 테마색 영역에 두고 펼친 본문만 꾸민다(11-1-2절, 3차 D4). `details` 전체가 투명한 글자색을 상속하지 않는지 확인한다.
- A4는 그림자가 사라지면 글자도 사라질 수 있다. 같은 요소에 발광·외곽선 효과를 덧쓰지 않는다. 인쇄·강제 색상·그림자 차단 환경이 중요하거나 확인하기 어렵다면 테마색 상속을 우선한다. 필수 안내와 조작 문구는 그림자 없이도 읽히는 영역에 둔다.
- `!important`, RGB 표기, 보정값 증가만으로 해결된다고 가정하지 않는다. 3차 A3도 읽혔으나 유사한 2차 B5는 웹 다크에서 흐렸다. A4는 네 모바일 화면에서 여러 색과 실제 문단을 함께 비교한 조합이다. `0.004`가 유일한 값이거나 모든 환경에서 꼭 필요하다는 결론은 내릴 수 없다.

**v7.1에서 옮길 때** · 고정된 밝은 바탕에서 `color:#202020`과 `0.004`만 사용한 문단은 검정 글자용 A4로 바꾼다. 테마에 맞춰도 되는 노트는 고정 바탕·글자색·보정을 함께 걷어낸다. 문서 전체에 일괄 치환하면 짙은 표지, 접기 표시, 버튼, 장식의 색까지 바뀔 수 있다. 각 구역의 실제 바탕을 확인한다.

**이전 웹 동작의 근거** [EV-ARCA-DARK-004] · 보관된 웹 스크립트는 `#222` 또는 `#000` 페이지를 기준으로 계산된 배경색이 완전 투명이거나 대비가 6을 넘는 요소를 골랐다. 후자의 배경색은 초기화했고, 대상 글자색의 페이지 대비가 3 미만이면 인라인 `color`를 지웠다. 그라데이션은 이미지이므로 별도 배경색이 없으면 이 검사에서 투명으로 판정될 수 있다. 구판의 `0.004` 단독 보정은 이 로직의 로컬 재현에서 효과가 있었다 [EV-VIEW-008, EV-VIEW-009]. 앱 내부 동작과 현재 웹의 모든 표시 경로는 확인되지 않았다. 모바일 게시 화면의 비교는 부록 A-20–A-22절을 따른다.

**라이트 모드 안내가 실제로 필요한 경우** · 안내 자체는 테마색으로 보이게 고정 종이 밖에 둔다.

```html
<div style="font-size:12px;text-align:center;padding:6px 12px;background:rgba(128,128,128,0.10);font-weight:700;border:1px solid rgba(128,128,128,0.42);">&#8251; 본 소개글은 라이트 모드에 최적화되어 있습니다.</div>
```

<a id="sec-10-1-7-2"></a>
##### 10-1-7-2. 색이 달라지는 글자와 고정색 본문 [AR73-07, AR73-08, AR73-09]

**바탕과 글자에 쓰는 그라데이션을 구별한다.** `background:linear-gradient(#fffaf0,#fffaf0)`는 크림색 바탕을 만든다. 끝에 `text`를 붙이면 배경이 글자 획 안에만 보이도록 한다. 9차 PC에서는 두 번째 방식의 지정색이 사라졌다. 밝은 바탕을 유지하려면 바깥 요소에 종이를 그리고 안쪽 글자에 3차 A4의 세 선언을 적용한다.

| 상황 | 선택 | 피할 실수 |
|---|---|---|
| 바탕색을 고정할 필요가 없음 | 10-1-7-1절 ①의 테마색 상속 | 흰 종이를 둔 채 글자색만 지우기 |
| 밝은 종이에 긴 본문과 여러 강조색 | 아래 예제의 그림자 방식 | 강조 구절의 `color`만 바꾸거나 나중에 그림자를 덮어쓰기 |
| 밝은 CSS 풍경 위의 제목과 설명 | 밝기가 충분한 영역에 두고 각 줄에 그림자색 지정 | 진한 언덕까지 문장이 내려가거나 다른 배경에서 대비가 낮아지는 경우 |
| 사진·무늬가 들어간 장식 글자 | `experimental`. 별도 이미지와 일반 제목을 우선 | 필수 문구, 링크, 복사 대상에 클리핑 의존 |

**여러 색을 쓰는 문장** · 9차 B2의 구절별 선언을 유지하고 바깥 시험용 색표와 번호를 뺀 응용형이다(`pattern-derived`). 색을 바꿀 때는 해당 구절의 `text-shadow` 끝 색상을 수정한다. 인라인 요소 사이의 개행은 추가 공백이 될 수 있어 한 줄로 작성했다.

```html
<div style="background:linear-gradient(#fffaf0,#fffaf0);padding:12px 15px 15px;font-size:15px;line-height:1.7;word-break:keep-all;"><span style="color:transparent;text-shadow:0 0 0 #173d3c;background-color:rgba(0,0,0,0.004);">정원에서 가장 먼저 핀 </span><span style="font-weight:bold;color:transparent;text-shadow:0 0 0 #993752;background-color:rgba(0,0,0,0.004);">장미</span><span style="color:transparent;text-shadow:0 0 0 #173d3c;background-color:rgba(0,0,0,0.004);"> 한 송이와 그 옆의 </span><span style="font-weight:bold;color:transparent;text-shadow:0 0 0 #265390;background-color:rgba(0,0,0,0.004);">수레국화</span><span style="color:transparent;text-shadow:0 0 0 #173d3c;background-color:rgba(0,0,0,0.004);"> 두 송이를 편지에 그려 넣었다.</span></div>
```

**밝은 풍경 위의 두 줄** · 9차 D4에서 시험용 바깥 틀을 덜어낸 응용형이다(`pattern-derived`). 글자가 길어지면 해와 언덕에 닿는지 좁은 화면에서 확인한다. 사진을 올릴 때는 6-7절과 11-6절의 별도 기준을 따른다.

```html
<div style="background:radial-gradient(ellipse 72% 55% at 7% 128%,#28615c 99%,transparent 100%),radial-gradient(ellipse 65% 69% at 84% 129%,#6ea48f 99%,transparent 100%),radial-gradient(circle at 85% 30%,#ffb663 0 15px,transparent 16px),linear-gradient(160deg,#a7dfd6,#fff2cd 80%);padding:14px 6% 54px;">
  <div style="font:bold 20px/1.4 Georgia,serif;color:transparent;text-shadow:0 0 0 #173d3c;background-color:rgba(0,0,0,0.004);">아침의 정원</div>
  <div style="font-size:14px;color:transparent;text-shadow:0 0 0 #993752;background-color:rgba(0,0,0,0.004);">햇살이 잎을 스친다.</div>
</div>
```

**v7.2에서 옮길 때** · 3차 A4를 적용해 잘 읽히던 문단은 그대로 둔다. 밝은 바탕에서 글자색이 바뀌는 구절을 찾고, `background`의 마지막 값이 `text`인지 확인한다. 바탕을 그리는 부모의 그라데이션은 유지하고, 색이 달라지는 글자 요소만 위 예제처럼 바꾼다.

**문제 해결 순서**

1. 단색 직사각형이나 그림 전체가 보이면 `background-clip:text`를 따로 선언했는지 본다. 7차 앱 다크에서 분리형은 실패했고 `background:… text` 단축형은 획 안에 표시됐다. 이 결과는 장식 글자에 한정한다.
2. PC에서 글자가 보이지만 자주색과 파란색이 사라졌다면 선택을 풀고 다시 본다. 8차의 짧은 문장이 읽혔어도 9차의 문단과 강조 구절에서는 단축형이 실패했다. 고정된 밝은 바탕의 본문은 그림자 방식으로 바꾼다.
3. 그림자가 빠지는 환경에서도 읽혀야 하면 바탕과 글자색을 함께 테마에 맡긴다. 인쇄, 강제 색상, 다른 브라우저에서는 두 방식 모두 재확인한다.

#### 10-1-8. 재질 표현법 · Material Recipes

| Material | Status | Compact recipe (concrete starting values — adapt hues to the source) |
|---|---|---|
| Parchment | pattern-derived [lineage: v6.4.1 verified record] | `background:linear-gradient(170deg,#1a1408,#1e180e)` + `border:1px solid #3a2a18` + `box-shadow:inset 0 0 30px rgba(20,10,0,0.5)` |
| Terminal glass | pattern-derived [lineage: v6.4.1 verified record] | `background:linear-gradient(180deg,#0a0a0a,#0d120d)` + mono type + `text-shadow:0 0 8px` in the phosphor hue + `box-shadow:inset 0 0 40px rgba(0,20,0,0.5)` |
| Velvet | pattern-derived [lineage: v6.4.1 verified record] | `background:linear-gradient(160deg,#1a0020,#0a0010)` + `box-shadow:inset 0 0 50px rgba(80,0,60,0.3)` |
| Cork board | pattern-derived [lineage: v6.4.1 verified record] | `background:linear-gradient(135deg,#cba978,#a8854f)` + `box-shadow:inset 0 0 120px rgba(90,60,25,0.35),inset 0 0 0 14px rgba(120,82,38,0.55)` |
| Cream paper | pattern-derived [lineage: v6.4.1 verified record] | `background:linear-gradient(170deg,#fffef8,#f4f0e2)` + `border:1px solid #e0d6bd` + `box-shadow:0 9px 18px rgba(50,32,10,0.4)` |
| Pushpin | pattern-derived [lineage: v6.4.1 verified record] | non-empty `div` + `display:inline-block;width:13px;height:13px;border-radius:50%;font-size:0;` + `box-shadow:0 2px 4px rgba(0,0,0,0.4),inset 2px 2px 2px rgba(255,255,255,0.6),inset -2px -2px 3px rgba(0,0,0,0.25)` + `&nbsp;` content |
| Glass-like panel | pattern-derived | pale gradient + thin border + `box-shadow:0 4px 20px rgba(0,0,0,0.3)`; no backdrop filter |
| Metal panel | pattern-derived | `background:linear-gradient(180deg,#3a3a3a,#1a1a1a)` + sharp 2px border + engraved `text-shadow:0 1px 0 #000` |
| Masking tape | pattern-derived | `background:linear-gradient(rgba(230,215,170,0.7),rgba(230,215,170,0.7))` translucent strip (check contrast over the underlying surface, Section 10-1-7-1) + simple or dashed border; no rotation |
| Blueprint panel | pattern-derived | navy surface, cyan rules, coordinate labels; no generated grid dependency |

`[lineage: v6.4.1 verified record]` identifies historical material recipes [EV-ARCA-641-MAT-001]. Their status in this guide is pattern-derived. Use the listed values as starting points.

The record [EV-ARCA-ALLOW-001] covers individual gradients, shadows, borders and non-empty decorative elements. Check the complete composition separately.

<a id="sec-10-1-9"></a>
#### 10-1-9. 한글 조판과 대체 글꼴 · Korean Typography and Font Stacks

Use fallback chains and ensure the layout survives when the first font is unavailable.

```text
Korean sans: 'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif
Korean serif: 'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif
Code / system: 'Consolas','Monaco','Courier New',monospace
```

Do not rely on Latin serif fonts such as Cambria, Georgia, or Times New Roman to define Korean title identity; they may style Latin characters while Hangul falls back to a visually unrelated system font. Verify the actual Korean fallback appearance when rendering is available.

Custom web fonts and the named Korean fonts cannot be assumed because external loading is blocked and device installations differ. Typography identity must survive through size, weight, line-height, spacing, rules, and composition rather than one preferred font name.

**Korean display craft (sanitizer-safe):**

- **Tracking contrast:** set large Hangul display titles (`32–64px`) to tight tracking (`letter-spacing:-1px` to `-2px`) and tight leading (`line-height:1.08–1.25`). Set compact uppercase Latin/serial eyebrows (`10–11px`) to wide tracking (`letter-spacing:3px–5px`). Never add wide tracking to Korean body prose.
- **Intentional `<br>` choreography for 360px:** long Hangul display titles can wrap mid-word. Use deliberate `<br>` breaks where the line boundary matters. Section 6-9 records an experimental `word-break:keep-all` comparison. Check the actual font and allow the title to grow vertically.
- **Role-based font pairing:** instead of locking a whole post to one font stack, pair Korean Serif (`Noto Serif KR / Nanum Myeongjo`) for titles and literary quotes with Korean Sans (`Pretendard / Noto Sans KR`) for specs, lists, and UI copy, and Monospace (`Consolas / Courier New`) for versions, serials, metrics, and code.

<a id="sec-10-1-10"></a>
#### 10-1-10. 기호와 문자 참조 · Symbols and Entities

HTML numeric entities can reduce source-copy corruption for many symbols:

```text
&#9888; warning     &#10003; check     &#9432; info
&#10022; star       &#9472; line       &#9656; triangle
```

Entities do not guarantee that every client has a matching glyph or emoji font. Prefer ASCII or common BMP symbols for functional labels, and always include a text label when the symbol carries meaning.

---

<a id="sec-10-2"></a>
### 10-2. 모바일과 접근성 · Mobile and Accessibility

Keep posts usable at a narrow content width, including about 360px. Use wrapping for content layout. For conditional text, Section 10-2-3 uses the site’s existing viewport rules. Do not embed `@media` or JavaScript in a post.

#### 10-2-1. 화면 폭과 열 수 · Column Budget

| Content type | Mobile-safe default |
|---|---:|
| Text cards or profiles | 1–2 columns |
| Short metadata | Up to 3 columns |
| Tiny numeric/icon stats | Up to 4 columns with minimal padding |
| Long labels, code, dialogue | 1 column |

Four 90px cells do not provide 80px of content space after normal card padding. Do not use the raw `360 ÷ column count` result without subtracting borders and horizontal padding.

Table cells do not automatically stack. If stacking is essential, author a vertical structure from the start or provide a separate mobile-oriented variant.

For stacking blocks, choose the spacing-tolerant inline-block pair in Section 11-6-3 or the wrapping inline-flex pattern in Section 10-2-2. Keep artwork out of `display:table` wrappers (Section 6-3).

Fixed asymmetric splits such as 68/32 are not mobile-safe by default. Use them only for short labels and compact metadata; choose a vertical variant when either side contains long Korean text, a wide CTA, or an essential explanation.

작은 두 칸의 고정 비율과 칸 사이 공백은 10-2-4절, 여러 장의 카드가 다음 줄로 넘어가는 조건은 10-2-2절을 따른다.

Layout tables may be announced as data tables by assistive technology. Use real `th`/`td` relationships only for tabular data. For visual card rows, keep DOM reading order logical, place headings and explanations in the cells themselves, and do not depend on visual column position to communicate meaning. Do not add `role="presentation"` or other ARIA solely by assumption; first verify that the target preserves it.

<a id="sec-10-2-2"></a>
#### 10-2-2. 본문 폭에 맞춰 카드를 줄바꿈하는 법 [AR70-05]

**본문 폭 기준** · v7.0의 AR70-05 재편집본과 로컬 비교는 부록 A-10절을 참고한다. 해당 시험은 본문 폭에 따른 줄바꿈을 다뤘다. 창 너비별로 내용을 전환한 AR71-03·04는 10-2-3절에서 따로 다룬다.

**기본 조합** · 부모에 `display:inline-flex;flex-wrap:wrap;width:100%;box-sizing:border-box;vertical-align:top;gap:12px`를 둔다. 각 카드에는 `box-sizing:border-box;min-width:0;max-width:100%`를 두고 아래 표에서 크기 규칙을 고른다. 전체 폭으로 늘어나야 하는 행에는 `width:100%`를 유지한다. `display:flex`로 바꾸지 않는다.

**먼저 마지막 줄을 결정한다.** 고정 크기인 우표나 작은 인물 배지는 가운데 모으고, 각자 본문이 있는 소개 카드는 남는 폭을 채우면 읽기 편하다.

| 만들고 싶은 모양 | 부모 조건 | 자식 조건 | 실험 |
|---|---|---|---|
| 카드가 3열에서 2열, 1열로 바뀌고 마지막 한 장이 넓어짐 | `display:inline-flex;flex-wrap:wrap;width:100%;gap:12px` | `flex:1 1 124px;min-width:0;box-sizing:border-box` | B |
| 마지막 한 장도 같은 폭으로 가운데 정렬 | 위 조건에 `justify-content:center` 추가 | `flex:0 1 124px`로 변경 | C |
| 고정 배지와 가변 설명 | `align-items:center;justify-content:center` 추가 | 배지 `flex:0 0 110px`, 설명 `flex:1 1 220px` | I |
| 설명 길이가 달라도 같은 줄의 하단 안내가 나란함 | `align-items:stretch` 추가 | 카드 안쪽 `display:inline-flex;flex-direction:column`, 맨 아래 안내 `margin-top:auto` | J |
| 접기를 하나만 열 때 옆 표의 높이는 유지 | `align-items:flex-start;gap:10px` | 각 details에 `flex:1 1 204px` | K |

**폭 계산** · 부모의 좌우 테두리와 패딩을 뺀 안쪽 폭을 사용한다. 같은 크기의 카드가 한 줄에 들어가는 최소 폭은 카드의 바깥 기준 폭 × 장수 + 가로 간격 × (장수 − 1)이다. 여기서는 카드의 바깥 여백이 없고, `border-box`로 테두리와 패딩을 124px 안에 포함했다. 긴 단어나 별도 최소 너비가 기준 폭을 키우면 다시 계산한다.

| 가로 간격 | 2장 | 3장 | 4장 |
|---|---:|---:|---:|
| 12px | 260px | 396px | 532px |
| 13px | 261px | 398px | 535px |

- **안쪽 폭이 360px이면** B는 첫 줄 두 장과 다음 줄 한 장으로 나뉜다. 양쪽 여백을 포함한 기기 폭만으로는 열 수를 정할 수 없다.
- **가로 간격만 늘려도** 세 장 사이의 틈은 두 곳이므로 1px 변경 시 경계가 2px 이동한다. 경계에 딱 맞춰야만 읽히는 설계는 피한다.
- **마지막 줄의 두 장이 너무 멀어지면** `space-between` 대신 `center` 또는 `flex-start`를 사용한다. 늘어날 필요가 없는 배지는 `flex-grow:0`으로 둔다.
- **긴 영문이 카드 밖으로 나오면** `min-width:0`와 실제 글자 줄바꿈을 따로 확인한다. 표시용 긴 문자열에는 `word-break:break-all`을 시험하되 일반 한글 문단에는 적용하지 않는다. 복사할 값에는 임의 공백을 추가하지 않는다.
- **정렬이 안 보이면** 부모에 남는 폭이 있는지 확인한다. F의 자동 폭 컨테이너는 콘텐츠에 맞춰 줄어들어 양끝 정렬이 눈에 띄지 않았다.

수식의 근거는 [CSS Flexbox의 줄 구성](https://www.w3.org/TR/css-flexbox-1/#algo-line-break)과 [CSS Box Alignment의 간격 규칙](https://www.w3.org/TR/css-align-3/#gaps)이다. 이 기준은 브라우저의 배치를 설명한다. 사이트의 속성 보존 범위는 별도로 대조한다.

<a id="sec-10-2-3"></a>
#### 10-2-3. 창 너비에 따라 표시와 복사 바꾸기

**너비의 기준** · 10-2-2절의 카드 줄바꿈은 부모의 안쪽 폭을 따른다. 아래 분기는 사이트 CSS의 `@media (min-width:768px)` 조건을 사용한다. 창 안에서 게시글 영역만 줄여도 분기가 그대로일 수 있다. PC와 모바일을 판별하는 기능으로 설명하지 않는다.

**응용 예제 · pattern-derived** · 첫 문장과 끝 문장을 공통으로 두고 두 가운데 문장을 서로 다른 `span`으로 나눈다. 선택 영역 안에는 문자 장식이나 빈 줄을 넣지 않는다.

```html
<div style="margin:10px 0;">보이는 입장권을 확인하고 첫 줄을 클릭한 뒤 Ctrl+C를 누르세요.</div>
<span class="user-select-all" style="display:block;padding:12px;border:1px solid #8888CC;border-radius:10px;line-height:1.8;">
  <span style="display:block;font-weight:700;">정원 입장권</span>
  <span class="d-block d-md-none">달빛 입장권 · 밤의 문</span>
  <span class="d-none d-md-block">햇빛 입장권 · 아침의 문</span>
  <span style="display:block;">나갈 때 반납하세요.</span>
</span>
```

좁은 창에서는 달빛, 넓은 창에서는 햇빛 한 줄만 보여야 한다. 두 너비에서 각각 이전 선택을 풀고 다시 선택해 평문으로 확인한다. 두 문구가 함께 나오거나 글의 의미가 달라지면 한 가지 공통 문구로 되돌린다. 768px은 관찰한 CSS 기준이다. 실기에서 경계 양옆을 픽셀 단위로 검증한 값은 아니다.

<a id="sec-10-2-4"></a>
#### 10-2-4. 두 칸을 같은 줄에 유지하는 법 [AR72-02, AR72-03]

**같은 줄을 유지할 때**는 11-1-1절의 `inline-flex`를 우선한다. **공간이 부족하면 카드를 다음 줄로 보내야 할 때**는 10-2-2절의 양수 기준 폭을 사용한다. `flex:1 1 0`은 두 칸이 남는 폭을 나눠 갖게 하므로 `flex-wrap:wrap`만 붙여도 좁은 화면에서 한 열로 전환된다고 가정하면 안 된다.

| 필요한 모양 | 작성 방법 | 확인한 사례 |
|---|---|---|
| 두 칸 균등, 간격 6px | 부모 `inline-flex`, 자식마다 `flex:1 1 0;min-width:0` | 2차 D1·D2·D5 |
| 왼쪽 설명과 오른쪽 색 표본 | 왼쪽 `flex:1 1 0`, 오른쪽 `flex:0 0 51%`, 양쪽 `min-width:0`. 6px 간격은 남은 폭에서 뺀다 | 3차 A·B |
| 44%와 56%를 빈틈없이 분할 | 부모 `font-size:0`, 두 자식의 글자 크기와 줄 높이 복원 | 2차 C3 |
| 짧은 인라인 항목 두 개 | 두 `span`을 `</span><span>`으로 붙이고 저장 후 공백 확인 | 2차 C7·C8 |
| 한쪽만 두 줄이어도 다른 쪽은 세로 가운데 | CSS 표와 `vertical-align:middle`, 텍스트에 한정 | 2차 D3·D6 |

**기존 `inline-block`을 유지할 때** · 아래는 C3을 응용한 예제다. 부모의 `font-size:0`은 태그 사이에 생긴 공백의 폭을 없앤다. 보이는 문구는 각각의 자식에 넣고 두 자식 모두 `font-size:14px`를 직접 지정한다. `1em`처럼 0을 기준으로 계산되는 크기를 쓰지 않는다.

```html
<div style="text-align:left;font-size:0;">
  <div style="display:inline-block;width:44%;box-sizing:border-box;vertical-align:middle;text-align:center;font-size:14px;line-height:29px;background:rgba(128,128,128,0.10);">왼쪽</div>
  <div style="display:inline-block;width:56%;box-sizing:border-box;vertical-align:middle;text-align:center;font-size:14px;line-height:29px;border:1px solid rgba(128,128,128,0.42);background:rgba(128,128,128,0.22);">오른쪽</div>
</div>
```

`box-sizing:border-box`는 테두리와 패딩을 너비 안에 포함한다. 형제 사이의 공백이나 바깥 여백은 별도로 계산한다. 합계가 100%인 두 `div`를 원문에서 붙여도 재편집 시 개행이 생길 수 있다. 2차 앱에서는 테두리를 없애거나 합계를 99%로 낮춰도 줄이 갈라졌다. 합계를 96%로 낮춘 행은 해당 기기에서 한 줄로 보였다.

**검수** · 편집기 저장 뒤 앱과 웹에서 각각 확인한다. 두 칸의 위아래 위치, 오른쪽 끝 잘림, 한쪽 문장의 줄바꿈, 글자 확대 시 겹침을 살핀다. 긴 URL이나 여러 문장이 들어가면 한 열을 우선한다. 재편집 공백과 로컬 재현은 부록 A-21절을 참고한다.

<a id="sec-10-2-5"></a>
#### 10-2-5. 글자 크기와 간격 · Type and Spacing

- Body copy SHOULD be at least 14px.
- Metadata SHOULD normally be at least 11–12px.
- Body line-height SHOULD generally remain between 1.65 and 2.0.
- Avoid large letter-spacing on Korean body text.
- Do not combine tiny type, low contrast, and dense padding in the same component.
- Long Korean labels SHOULD use natural line breaks or a wider row.
- Normal text SHOULD reach at least 4.5:1 contrast. Text at least 24px regular or about 18.7px bold MAY use the 3:1 large-text threshold.
- If no contrast tool or measured source is available, use a conservative high-contrast pair and do not claim measured WCAG compliance.

**Vertical rhythm and 360px horizontal padding budget:**

- **Three-step vertical spacing ratio:** keep spacing inside a component (`6–10px`) strictly smaller than spacing between sibling items (`14–20px`), and strictly smaller than major scene breaks (`32–44px`). Clear spacing hierarchy separates sections without multiplying card borders.
- **Mobile horizontal padding budget:** keep combined left+right padding across nested wrappers at or below roughly `48–56px` (for example outer `14–16px` + inner card `12–14px`) so 360px readers retain about `290–310px` of readable line width.
- **Hanging-indent lists:** for numbered steps, categorized patch notes, or icon-prefixed feature lists, use `display:table` / `display:table-cell` on `div` rows (Sections 11-1-4 and 11-1-12) rather than inline `span` pairs so wrapped lines at 360px stay aligned under the text column.

<a id="sec-10-2-6"></a>
#### 10-2-6. 링크와 조작 요소 · Links and Actions

Check the destination as well as the link. In Section A-9 F, both fragment URLs remained but the two target IDs disappeared. Do not rely on fragment navigation for essential content.

- A link SHOULD be distinguishable by more than color alone: underline, border, button surface, or clear link context.
- A primary CTA SHOULD provide at least a 24×24 CSS px clickable target or equivalent spacing from adjacent targets. In Arca/Froala, put the padding and button surface on an `inline-block` child inside the anchor.
- The styled child MUST remain inside the anchor so the entire visible button is clickable; do not use an unlinked decorative sibling as the button surface.
- For a full-card link, test the image, title and inner padding separately (Section 11-1-6-1). A linked image can lose its `alt`. Give the destination a visible name within the same link.
- Do not remove the browser's keyboard focus indicator. Because `outline` is blocked in this target, preserve the native focus treatment instead of attempting `outline:none` or an unverified replacement.
- When `target="_blank"` materially changes the interaction, include visible wording such as `새 탭` or state it in the surrounding link context.
- External URLs MUST use `https:` unless a supplied target requires another safe scheme.
- Reject or neutralize `javascript:` and unknown executable schemes.
- Describe an interaction in device-neutral wording (`누르면`, `선택하면`) unless the
  behavior genuinely differs by device. Do not assume a touch-only or mouse-only reader.

**Distribution link durability.** For a download that will be updated later, link a
target that stays correct without editing the post:

- prefer a release index or `latest` endpoint (for example `.../releases/latest`), or a
  stable update URL;
- use a version-pinned asset URL only when the post intentionally documents that exact
  version, such as archived patch notes or a reproduction report;
- when a version number sits beside the link, state whether the link follows the newest
  release or is pinned.

A version-pinned asset URL inside an evergreen introduction post is a defect: the post
silently rots at the next release while still looking correct.

<a id="sec-10-2-7"></a>
#### 10-2-7. 이미지와 미디어 · Images and Media

- Provide meaningful alternative text when the editor workflow supports it.
- In [AR76-01–04] the returned HTML lacked all 69 supplied image `alt` attributes. Keep an equivalent caption or visible link label and check the saved page (Section 11-1-5-6).
- Keep essential instructions outside images.
- For normal-mode paste, size visible `img` elements with `max-width:100%` alone. Width, height, display and margin were dropped in [EV-ARCA-IMG-006]. Keep files up to about 860px wide by default. For direct HTML input use [11-1-5-4](#sec-11-1-5-4) and check the visible proportions on both PC and mobile.
- Put a short instruction line directly above each screenshot it explains (caption row). Do not list all steps first and all screenshots later; the reader should not scroll back up to match text to an image.
- Do not place a wide image beside long text in a fixed split on mobile.
- Screenshot captions use readable text colors, not accent-only prose.
- For an animated WebP, choose between a visible image and a CSS background in [11-6-5](#sec-11-6-5). The reader can show playback controls even when the editor contains `<img>`. Check the saved post before promising playback behavior.
- Use `video` or `iframe` only for a user-supplied or explicitly approved trusted HTTPS source.
- For MP4, prefer the source uploaded to the same post. Preserve the address supplied by the editor. Check for `/blocked.mp4` and test playback separately (Section 11-1-5-7).
- Do not invent embed URLs or assume that a chat preview proves the embed survives Arca save/reload.

<a id="sec-10-2-8"></a>
#### 10-2-8. 색 이외의 정보 구분 수단 · Meaning Beyond Color

Warnings, success states, selected states, and categories SHOULD include a text label, number, or shape difference. A red/green distinction alone is insufficient.

---

<a id="ch11"></a>
## 11. 구성 요소와 특수 효과

### 기능별 예제 찾기

| 만들고 싶은 것 | 참고할 절 |
|---|---|
| 두 칸 배치, 접기, 강조, 순서 안내 | [11-1-1절](#sec-11-1-1) 가로 배치 · [11-1-2절](#sec-11-1-2) 접기 · [11-1-3절](#sec-11-1-3) 강조 상자 · [11-1-4절](#sec-11-1-4) 타임라인 |
| 스크린샷과 다운로드 | [11-1-5-1절](#sec-11-1-5-1) 이미지 틀 · [11-1-5-2절](#sec-11-1-5-2) 빈칸 · [11-1-5-3절](#sec-11-1-5-3) 표시 폭 · [11-1-6절](#sec-11-1-6) 버튼 |
| 사진 폭과 액자 | [11-1-5-4절](#sec-11-1-5-4) 픽셀·퍼센트 · [11-1-5-5절](#sec-11-1-5-5) 정사각형과 모서리 |
| 사진 설명과 조작 | [11-1-5-6절](#sec-11-1-5-6) 캡션·접기 · [11-1-6-1절](#sec-11-1-6-1) 사진과 카드 링크 |
| 직접 올린 영상 | [11-1-5-7절](#sec-11-1-5-7) MP4 재생과 반복 |
| 코드, 읽는 법, 변경 내역과 수치 | [11-1-7절](#sec-11-1-7) 코드 · [11-1-9절](#sec-11-1-9) 정보 띠 · [11-1-10절](#sec-11-1-10) 테두리 · [11-1-11절](#sec-11-1-11) 발음 · [11-1-12절](#sec-11-1-12) 변경 내역 · [11-1-13절](#sec-11-1-13) 게이지 |
| 첫 화면과 장식 | [11-2절](#sec-11-2) 연출법 · [11-3절](#sec-11-3) 기본 예시 · [11-4절](#sec-11-4) 장식 기법 · [11-5절](#sec-11-5) 효과별 색인 |
| 표지와 그림 | [11-6절](#sec-11-6) 배경 이미지 · [11-7절](#sec-11-7) 이미지 없이 그리기 |
| 움직이는 WebP, 흰 배경과 재생 버튼 | [11-6-5절](#sec-11-6-5) 표지 코드와 문제 해결 · [부록 A-28절](#sec-a-28) 기기별 관찰 |
| 펼치는 장면, 형광펜과 표 | [11-8절](#sec-11-8) 열기 · [11-9절](#sec-11-9) 여러 줄 강조와 표 병합 |
| 좌표와 선택형 장치 | [11-10절](#sec-11-10) 좌표와 필터 · [11-11절](#sec-11-11) 조합별 결과 · [11-12절](#sec-11-12) 인물 카드와 단서 |
| 선택하고 복사할 노트 | [11-1-8절](#sec-11-1-8) 단일 노트 · [11-13절](#sec-11-13) 문단 조립 · [10-2-3절](#sec-10-2-3) 창 너비별 문구 |
| 위치 고정과 움직임 | [11-14절](#sec-11-14) 좌표·스크롤·움직임 · [6-10절](#sec-6-10) 사이트 클래스 |
| **[증보]** 눌러서 바꾸는 화면 | [11-15절](#sec-11-15) 뒤집힌 접기 · 겹침 레이어 · 한 번 재생 · 누르는 자리 · [스위치](#sec-11-15-8) · [문 열기](#sec-11-15-9) |
| **[증보]** 배경으로 만드는 모양 | [11-16절](#sec-11-16) 아치·원형 틀 · 인물 카드 · 버튼 아이콘 · [그림 한 장에 여러 칸](#sec-11-16-4) |

**예제의 검증 범위** · [6-6절](#sec-6-6)에서 각 상태의 의미를 확인한다. 편집기에 코드가 남은 경우와 실제 게시 화면에서 동작을 확인한 경우를 구분한다.

<a id="sec-11-1"></a>
### 11-1. 공통 구성 요소 · Shared Components

Place fixed-color components on the intended surface (Sections 9-2, 10-1-7-1). For theme-aware components keep ancestors free of fixed ink, paper and inherited shadows. All color-token substitutions follow the guidance at the start of Section 9-2.

<a id="sec-11-1-1"></a>
#### 11-1-1. 가로 두 칸 · Horizontal Split

**짧은 두 칸 · 기본형** [AR72-02 D1·D2·D5] · 6px 간격을 제외한 폭을 균등하게 나눈다. 자식의 `min-width:0`는 칸의 축소를 허용한다. 폭이 좁아질 때 한 열로 쌓아야 하는 카드는 10-2-2절을 따른다.

```html
<div style="display:inline-flex;width:100%;flex-wrap:wrap;align-items:stretch;gap:6px;box-sizing:border-box;vertical-align:top;">
  <div style="flex:1 1 0;min-width:0;box-sizing:border-box;max-width:100%;vertical-align:middle;text-align:center;font-size:14px;font-weight:700;line-height:29px;background:rgba(128,128,128,0.10);">왼쪽</div>
  <div style="flex:1 1 0;min-width:0;box-sizing:border-box;max-width:100%;vertical-align:middle;text-align:center;font-size:14px;font-weight:700;line-height:29px;background:rgba(128,128,128,0.22);">오른쪽</div>
</div>
```

**CSS 표 · 세로 정렬** [AR72-02 D3·D6] · 텍스트가 한쪽에서만 두 줄로 늘어나도 반대편을 가운데 맞출 때 사용한다. 이미지에는 적용하지 않는다(6-3절).

```html
<div style="display:table;width:100%;">
  <div style="display:table-cell;width:50%;vertical-align:middle;padding:16px;border-right:1px solid {BORDER};">Left</div>
  <div style="display:table-cell;width:50%;vertical-align:middle;padding:16px;">Right</div>
</div>
```

긴 본문은 한 열로 쓴다. 44%와 56%처럼 비율이 정해진 조합은 10-2-4절을 참고한다. 실제 표를 쓸 때는 6-4절의 테두리와 접근성 기준을 따른다.

<a id="sec-11-1-2"></a>
#### 11-1-2. 접기와 펼치기 · Collapsible Section

**기본형 · 테마색 상속** [AR72-01 E2, AR72-03 D4] · 제목과 본문 모두 사이트 색을 물려받을 수 있는 위치에 둔다. 아래 예제들은 시험 구조를 줄여 쓴 응용형이다.

```html
<details style="border:1px solid rgba(128,128,128,0.42);border-radius:5px;">
  <summary style="padding:10px 12px;font-weight:700;font-size:16px;background:rgba(128,128,128,0.10);">서점의 기차표 · 접기 / 펼치기</summary>
  <div style="padding:10px 12px;font-size:15px;line-height:1.8;">기차표 뒷면에는 작은 글씨로 역 이름이 적혀 있었다.</div>
</details>
```

**고정색 노트 · 3차 D4** · 제목은 그대로 두고 복사할 본문만 크림 바탕에 파란 글자로 표시한다. `summary`와 바깥 `details`에는 `color:transparent`를 주지 않는다. 고정 종이 안에 이 예제를 넣으면 제목이 테마색을 물려받지 못할 수 있으므로 종이와 접기를 형제로 배치한다.

```html
<details style="border:1px solid rgba(128,128,128,0.42);border-radius:5px;">
  <summary style="padding:10px 12px;font-weight:700;font-size:16px;background:rgba(128,128,128,0.10);">서점의 기차표 · 접기 / 펼치기</summary>
  <div style="padding:7px;"><span class="user-select-all" style="display:block;padding:10px 12px;border-radius:5px;border:1px solid rgba(128,128,128,0.42);font-size:15px;line-height:1.8;background:linear-gradient(#fff8e6,#fff8e6);color:transparent;text-shadow:0 0 0 #164a84;background-color:rgba(0,0,0,0.004);">[첫 줄] 서점의 기차표<br>둘째 줄 · Aa 0123 &amp; &lt;기록&gt;<br>[끝] 한 번 더</span></div>
</details>
```

**제목과 표시를 따로 확인한다.** 3차 D3은 제목에 A4를 적용해 글자는 읽혔지만 기본 삼각형이 보이지 않았다. D4는 삼각형과 펼친 본문이 모두 보였다. 기본 표시가 필요할 때는 `list-style:none`이나 `display:block`을 `summary`에 넣지 않는다. 장식형 제목을 쓰면 ‘접기 / 펼치기’처럼 동작을 글자로 안내한다.

**장식 기호를 직접 넣을 때** [AR73-07 C, AR73-09 C] · 고정된 밝은 바탕에서 `summary` 안쪽 `span`에만 그림자 조합을 준 9차 C2는 제목과 서명이 읽혔다. 이 시험은 기본 삼각형을 숨기고 고정 기호 ↕를 사용했다. 열림에 따라 바뀌는 기호는 아니다. 7차의 덮개 방식은 점이나 사각형이 남았다. 상태 표시가 중요하면 위 기본형을 쓴다.

`open`과 `name`이 사라진 사례가 있다(부록 A-7절 G01·G02). 1차 D6·E1·E2도 재편집본에서 `open`이 사라졌다. 처음부터 보여야 할 내용은 밖에 두고 각 항목은 독립적으로 열고 닫게 만든다. 접기를 복사 옵션으로 사용할 때는 11-13절을 따른다.

**썸네일이 있는 제목** · [필름 02](#sec-a-29)에서 PC는 제목 글자를 누르면 접기가 작동했고 사진을 누르면 사진이 확대됐다. `summary`에 동작을 알리는 글자를 남긴다. 사진이 접기 안에 있어야 하면 [11-1-5-6절](#sec-11-1-5-6)처럼 펼친 본문에 둔다.

<a id="sec-11-1-3"></a>
#### 11-1-3. 강조 안내 상자 · Callout

```html
<div style="padding:17px 20px;background:linear-gradient(90deg,{CALLOUT_BG},{BG});border-left:3px solid {CALLOUT_COLOR};margin:16px 0;">
  <div style="font-size:11px;letter-spacing:3px;color:{CALLOUT_COLOR};font-weight:800;">{CALLOUT_LABEL}</div>
  <div style="font-size:14px;color:{TEXT};line-height:1.75;margin-top:7px;">Callout body</div>
</div>
```

Use text labels such as `안내`, `주의`, or `중요` so meaning is not conveyed by color alone.

<a id="sec-11-1-4"></a>
#### 11-1-4. 단계별 타임라인 · Step Timeline (Hanging-Indent Row)

Use `display:table` on a `div` (never a `<table>`) so multi-line step descriptions at 360px stay aligned under the text column instead of wrapping underneath the number badge.

```html
<div style="border-left:2px solid {ACCENT};margin-left:8px;">
  <div style="display:table;width:100%;box-sizing:border-box;padding:10px 0 10px 14px;border-bottom:1px solid {BORDER};">
    <div style="display:table-cell;width:32px;vertical-align:top;"><span style="display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:linear-gradient(135deg,{ACCENT},{ACCENT_DARK});color:{CTA_TEXT};font-size:11px;font-weight:800;">1</span></div>
    <div style="display:table-cell;vertical-align:top;font-size:14px;line-height:1.7;color:{TEXT};">Step description — wraps cleanly on 360px without sliding under the badge</div>
  </div>
</div>
```

<a id="sec-11-1-5"></a>
#### 11-1-5. 스크린샷과 삽화 배치 · Screenshot and Art Staging

먼저 **어느 모드에 무엇을 넣는지** 확인한다. 일반 편집 화면에 서식이 있는 이미지를 붙이는 경로와 사진을 업로드한 뒤 HTML 모드에서 태그를 편집하는 경로는 결과가 달랐다. 이 차이의 원인을 입력 모드 하나로 단정할 수는 없다.

| 상황 | 먼저 할 일 | 예제 |
|---|---|---|
| 일반 모드 붙여넣기 또는 입력 경로 미상 | `img`는 `style="max-width:100%;border:0;"`을 기본으로 두고 틀과 장식은 바깥 `div`에 둔다. 원본 폭은 보통 약 860px 이내로 준비한다. | [기본 액자](#sec-11-1-5-1) · [두 배 해상도](#sec-11-1-5-3) |
| 편집기에서 나중에 사진을 넣을 자리 | 삽입용 빈칸의 높이를 저장 후 확인한다. | [빈칸](#sec-11-1-5-2) |
| 같은 글에 올린 사진을 HTML 모드에서 편집 | 표시 폭을 정한 뒤 사진과 액자에 효과를 나눠 준다. | [폭 지정](#sec-11-1-5-4) → [액자](#sec-11-1-5-5) |
| 사진에 설명이나 동작 추가 | 캡션, 접기, 목적지 이동 중 필요한 기능을 고른다. | [설명과 접기](#sec-11-1-5-6) · [링크 카드](#sec-11-1-6-1) |

일반 모드 사례 [EV-ARCA-IMG-006]에서는 `max-width`와 `border`가 남고 `width`·`height`·`display`·`margin`이 빠졌다. 이 경로의 둥근 모서리와 그림자는 미확인이다. 사진을 미리 채운 HTML은 `td`·`th`나 `display:table` 안에 넣지 않는다([6-3절](#sec-6-3)).

움직이는 WebP를 붙여넣으면 읽기 화면에 재생 막대가 나타날 수 있다. 표지의 조작부를 피하려면 [11-6-5절](#sec-11-6-5)을 따라 배경을 만들고, 원본을 보관하는 `img`에만 [6-7절](#sec-6-7)의 별도 크기 규칙을 적용한다.

<a id="sec-11-1-5-1"></a>
##### 11-1-5-1. 이미지가 들어 있는 창틀과 액자 · Pre-Filled Image Frames (Window Chrome & Museum Mat)

**Status:** pattern-derived (v7.2); `div`-based framing avoids table-cell expansion. Put the instruction or caption line directly above the frame (Section 10-2-7).

Studio Window Frame (for UI, tool, or before/after screenshots):

```html
<div style="margin:16px 0;border:1px solid {BORDER};border-radius:8px;background:linear-gradient(180deg,{SURFACE},{BG});box-shadow:0 8px 20px rgba(0,0,0,0.18);">
  <div style="display:table;width:100%;box-sizing:border-box;padding:8px 12px;border-bottom:1px solid {BORDER};background:linear-gradient(90deg,{BG},{SURFACE});">
    <div style="display:table-cell;width:54px;vertical-align:middle;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:linear-gradient(#e06c75,#e06c75);margin-right:5px;font-size:0;line-height:0;">&nbsp;</span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:linear-gradient(#e5c07b,#e5c07b);margin-right:5px;font-size:0;line-height:0;">&nbsp;</span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:linear-gradient(#98c379,#98c379);font-size:0;line-height:0;">&nbsp;</span></div>
    <div style="display:table-cell;vertical-align:middle;font-family:{FONT_MONO};font-size:11px;font-weight:700;color:{META};">FIG.01 — 화면 설명 한 줄</div>
  </div>
  <div style="padding:8px;text-align:center;font-size:0;line-height:0;">
    <img src="{IMG_URL}" alt="화면 설명 한 줄" style="max-width:100%;border:0;">
  </div>
</div>
```

Museum Mat / Specimen Frame (for key art, character scenes, or editorial prints):

```html
<div style="margin:18px 0;padding:12px;background:linear-gradient(170deg,{SURFACE},{BG});border:1px solid {BORDER};box-shadow:0 8px 22px rgba(0,0,0,0.16);">
  <div style="padding:0 2px 8px;font-size:12px;font-weight:700;color:{META};">&#9656; 장면 제목 · 짧은 안내</div>
  <div style="padding:6px;border:1px solid {BORDER};background:linear-gradient(180deg,{BG},{SURFACE});text-align:center;font-size:0;line-height:0;">
    <img src="{IMG_URL}" alt="장면 제목" style="max-width:100%;border:0;">
  </div>
</div>
```

<a id="sec-11-1-5-2"></a>
##### 11-1-5-2. 편집기에서 이미지를 넣을 빈칸 · Empty Editor Insertion Slot

**Status:** experimental until the exact empty-cell height pattern survives Arca save/reload. Use this table pattern **only** when the user will paste screenshots manually inside the Arca editor later; for pre-filled images, use Section 11-1-5-1.

Use `height`, not `min-height`, because CSS does not define a reliable `min-height` effect for table cells.

```html
<table style="width:100%;border-collapse:collapse;border:0;">
  <tbody>
    <tr style="border:0;">
      <td style="background:linear-gradient(90deg,{SURFACE},{BG});border:1px solid {BORDER};text-align:center;padding:8px 10px;font-size:12px;font-weight:700;color:{TEXT};">Screenshot caption</td>
    </tr>
    <tr style="border:0;">
      <td style="background:linear-gradient(180deg,{BG},{SURFACE});border:1px solid {BORDER};text-align:center;vertical-align:top;height:120px;"></td>
    </tr>
  </tbody>
</table>
```

Paste the image into the empty cell in the editor. Do not insert `&nbsp;` into this cell. Verify the empty height after save/reload before reusing this pattern; if it collapses, do not report the slot as verified.

<a id="sec-11-1-5-3"></a>
##### 11-1-5-3. 표시 폭 지정과 두 배 크기 이미지 · Display-Width Wrapper, 2× Export, Cut-Out Assets

**Status:** viewer-pass [EV-VIEW-013].

An image exported at its display size looks soft on high-density phone screens. Export at 2× the display width and let a wrapper set the size:

```html
<span style="display:inline-block;width:390px;max-width:100%;vertical-align:bottom;font-size:0;line-height:0;"><img src="{IMG_URL}" alt="설명" style="max-width:100%;border:0;"></span>
```

- Layout, tables, captions, and body text are HTML. Images are artwork only: cut-out characters, frames, objects, thumbnails. Do not bake a whole section into one image.
- Bake text into an image only for a typeface HTML cannot show (for example a script title). Export it with a transparent background.
- Merge decorative cut-outs into the artwork they decorate, or enlarge them and crop at a corner. Do not float them small beside the subject.
- Flatten transparent art onto the surface color before saving to an opaque format; otherwise transparent holes turn black.

<a id="sec-11-1-5-4"></a>
##### 11-1-5-4. HTML 모드에서 사진 폭 정하기

**가로 사진은 폭부터 정한다.** 원본 비율을 유지하려면 고정 높이를 함께 넣지 않는다. 같은 글에 사진을 올리고 HTML 모드에서 그 사진의 `img`를 찾는다. 주소와 편집기가 붙인 클래스를 유지하면서 HTML 크기 속성과 기존 `style`의 크기 값을 함께 확인한다. 같은 태그에 `style`을 두 번 쓰지 않는다.

| 원하는 결과 | 입력 | 확인한 범위 |
|---|---|---|
| 가로 160px로 표시 | `width="160"` 또는 CSS `width:160px` 중 하나와 `max-width:100%` | 240px 틀에 16:9 사진이 160×90으로 표시됨 |
| 부모 안쪽 폭의 절반 | CSS `width:50%`와 `max-width:100%` | 240px 틀에서 120px, 160px 틀에서 80px. HTML `width="50%"`는 사라짐 |
| 부모 폭에 맞추고 원본 비율 유지 | HTML 크기 속성을 빼고 CSS `width:100%`, `max-width:100%`, `height:auto` | [전시실 D0](#sec-a-32)의 160px 틀에서 160×90 |
| 최소·최대 폭 조정 | `min-width:96px` 또는 `max-width:96px` | [청사진 D3·D4](#sec-a-30)에서 각각 96px로 제한됨. 기본 상한은 `100%`로 둔다. 하한이 본문보다 크면 이 상한을 함께 줘도 넘칠 수 있다. |

**붙여넣기 전** · 11-1-5-4~11-1-5-7절과 11-1-6-1절의 사진·영상 예제는 `pattern-derived`다. 시험에서 눈금과 비교용 표식을 걷어 내고 설명과 주소를 예시로 바꿨다. `{IMG_URL}`에는 같은 글의 사진 `src` 전체를 넣는다. 기존 태그를 옮긴다면 `data-originalurl`과 편집기가 붙인 클래스는 있을 때 그대로 복사한다. `alt`에도 실제 내용을 쓰고 필요한 정보는 눈에 보이는 글자로 남긴다.

```html
<div style="text-align:center;">
  <img src="{IMG_URL}" alt="항구에서 본 등대" style="width:160px;max-width:100%;border:0;">
</div>
```

**폭이 뜻대로 바뀌지 않을 때** · [인쇄소 A3·B1](#sec-a-31)에서 HTML `width="160"`과 CSS `width:100%`가 함께 있으면 재편집본에 `width:160px`이 남았다. HTML 높이 160과 CSS `height:auto`가 겹친 경우도 `height:160px`이 남았다. 폭과 높이를 바꿀 때는 같은 축에 남아 있는 이전 속성까지 확인한다.

<a id="sec-11-1-5-5"></a>
##### 11-1-5-5. 사진과 액자를 따로 꾸미기

사진은 `img`, 액자는 사진을 바로 감싼 `div`다. [전시실 A~D](#sec-a-32)에서 효과를 넣은 위치에 따라 결과가 달라졌다.

| 목적 | 적용할 곳 | 주의할 점 |
|---|---|---|
| 액자 안에서 사진을 가로 가운데에 놓기 | 부모 `div`의 `text-align:center` | 사진을 한 줄 안에 놓은 A1 기준이다. |
| 액자를 옮기거나 사진 둘레에 띠 만들기 | 부모의 `margin`으로 바깥 간격, `padding`으로 안쪽 간격 설정 | 사진 자체의 `margin`은 두 시험에서 화면 결과가 달랐다. 사진의 `padding`은 PC에서 사진 폭을 줄였다. |
| 액자와 사진을 각각 둥글게 만들기 | 두 요소에 `border-radius`를 각각 지정 | 둥근 부모만으로 자식 사진의 모서리가 잘리지 않았다. |
| 그림자 위치 선택 | 사진에 주면 액자 안쪽 사진 가장자리, 액자에 주면 액자 바깥쪽 | 사진에 넣는 경우 그림자가 놓일 공간을 확보한다. |

**여백이 있는 액자** · C1에서 확인한 사진 반경 12px, 액자 반경 20px와 그림자를 조합했다. 이 응용 예제는 사진 160px, 양쪽 여백 24px, 양쪽 테두리 4px를 합한 188px을 액자 폭으로 잡고 좁은 칸에서는 줄어들게 했다.

```html
<div style="text-align:center;padding:8px 16px 16px;">
  <div style="display:inline-block;box-sizing:border-box;width:188px;max-width:100%;padding:12px;border:2px solid #2A2925;border-radius:20px;background:linear-gradient(#FFFFFF,#FFFFFF);box-shadow:6px 6px 0 #816336;font-size:0;line-height:0;">
    <img src="{IMG_URL}" alt="방파제 끝의 등대" width="160" style="max-width:100%;border:0;border-radius:12px;">
  </div>
</div>
```

**가로 사진 전체를 정사각형 안에 넣기** · D2처럼 액자에만 `aspect-ratio:1 / 1`을 준다. 안쪽 폭 160px에 16:9 사진을 넣으면 사진 높이는 90px이고 위아래에 약 35px씩 남는다. 양쪽 2px 테두리까지 합치면 바깥 폭은 164px이다. 더 좁은 칸에서는 액자 안쪽 폭을 칸 너비보다 4px 이상 작게 잡는다.

```html
<div style="text-align:center;">
  <div style="display:inline-flex;box-sizing:content-box;width:160px;max-width:100%;aspect-ratio:1 / 1;align-items:center;justify-content:center;vertical-align:top;border:2px solid #2A2925;background:linear-gradient(#FFFFFF,#FFFFFF);font-size:0;line-height:0;">
    <img src="{IMG_URL}" alt="방파제와 등대가 모두 보이는 가로 사진" style="border:0;max-width:100%;width:100%;height:auto;">
  </div>
</div>
```

**여백 없이 채우기** · 업로드 전에 원본의 복사본을 원하는 구도로 잘라 둔다. 사진 자체를 1:1로 지정한 D3~D5에서는 중앙 원이 타원으로 늘어났다. `object-fit:cover`·`object-fit:contain`과 부모 `overflow:hidden`은 재편집본에서 사라졌다. D2의 세로 사진 배치는 미확인이다.

<a id="sec-11-1-5-6"></a>
##### 11-1-5-6. 삽화에 설명을 붙이거나 접어 두기

**그림과 작품명** · [필름 03](#sec-a-29)에서 `figure` 안에 사진과 `figcaption`을 차례로 넣은 구조가 남았다. 사진 설명은 그림 아래에 두고, 작업 순서를 알려 주는 스크린샷은 [11-1-5-1절](#sec-11-1-5-1)처럼 안내를 먼저 둔다. 표의 `caption`은 [6-1절](#sec-6-1)을 따른다.

```html
<figure style="margin:0 auto;max-width:332px;padding:12px;line-height:0;text-align:center;border:1px solid #BC9E7C;">
  <img src="{IMG_URL}" alt="수평선 너머로 해가 지는 항구" style="max-width:100%;border:0;">
  <figcaption style="padding:13px 2px 4px;font-size:16px;line-height:1.55;">해 질 녘의 동쪽 부두</figcaption>
</figure>
```

**사진을 접어 두기** · [필름 02](#sec-a-29)에서는 `summary` 안의 사진을 누르면 확대됐다. 제목 글자로 열고 닫는 예제는 아래와 같다. 꼭 필요한 안내는 접기 밖에도 둔다.

```html
<details>
  <summary style="padding:12px 10px;font-size:16px;font-weight:700;">동쪽 부두 사진 보기</summary>
  <div style="padding:8px 10px;">방파제 끝에서 본 등대</div>
  <div style="text-align:center;"><img src="{IMG_URL}" alt="방파제와 등대" style="max-width:100%;border:0;"></div>
</details>
```

<a id="sec-11-1-5-7"></a>
##### 11-1-5-7. 직접 올린 MP4의 재생과 반복

1. 같은 글에 MP4와 대표 이미지를 올린다. HTML 모드에서 `video`와 포스터로 쓸 `img`의 `src` 전체를 각각 찾는다. [필름 05](#sec-a-29)의 외부 MP4 한 건은 주소가 `/blocked.mp4`로 바뀌었다.
2. 원래 `video`의 주소와 편집기가 만든 속성을 보존한다. 아래 `{VIDEO_SRC}`에는 영상 주소, `{POSTER_SRC}`에는 그림 주소를 넣는다. 두 주소를 바꾸거나 서명 부분을 줄이지 않는다.
3. 재생 조작부를 두고 수동 시작을 기준으로 안내한다. 한 번만 재생해야 하는 작업은 실제로 끝에서 멈추는지 먼저 시험한다. [청사진 A3](#sec-a-30)에서는 입력에서 뺀 `loop`가 재편집본에 나타났다.

```html
<div style="margin-bottom:8px;">6초 눈금 영상 · 재생 버튼을 눌러 시작</div>
<video src="{VIDEO_SRC}" poster="{POSTER_SRC}" controls muted playsinline preload="metadata" loop style="width:100%;max-width:100%;height:auto;aspect-ratio:16 / 9;background-color:#0B294D;"></video>
```

이 예제는 16:9 무음 영상의 반복 재생용이다. 문구와 재생 시간은 실제 파일에 맞춘다. 자동 시작, 전체 화면 전환, 포스터 표시와 소리 상태는 각각 확인한다. 움직이는 WebP의 재생 버튼은 [11-6-5절](#sec-11-6-5)에서 따로 다룬다.


<a id="sec-11-1-6"></a>
#### 11-1-6. 다운로드 버튼 · Download CTA

```html
<div style="text-align:center;padding:20px 0;">
  <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:13px 34px;background:linear-gradient(135deg,{ACCENT},{ACCENT_DARK});border:1px solid {ACCENT};border-radius:8px;color:{CTA_TEXT};font-size:14px;font-weight:800;">Download · 새 탭</span></a>
</div>
```

Apply background, padding, border, radius and label styling to the `inline-block` child of the anchor. An observed paste removed the anchor’s own style [EV-ARCA-IMG-006]. Check the full clickable area and contrast at both ends of the gradient.

[필름 04](#sec-a-29)와 [청사진 C](#sec-a-30)에서도 `a`의 `text-decoration:none`이 빠졌다. 기존 버튼 예제에서 이 선언이 없어져도 제목과 테두리가 구별되는지 확인한다. 사진과 빈칸까지 눌러야 하는 카드는 [11-1-6-1절](#sec-11-1-6-1)을 따른다.

**버튼 글자색** · 짙은 버튼에 밝은 글자는 일반 `color`를 쓴다. 밝은 버튼에 어두운 글자가 필요하면 안쪽 글자 `span`에만 10-1-7-1절을 응용하고 테두리 색은 따로 지정한다. 3차에는 실제 링크가 없었으므로 버튼은 게시 화면에서 글자와 터치 영역을 다시 확인한다. 핵심 동작은 짙은 버튼과 밝은 글자를 우선한다.

For two equal-priority downloads, do not place the anchors in a layout table merely to make two columns. In the observed Arca mobile render, host table and cell lines remained visible around otherwise-correct buttons [EV-ARCA-CTA-002]. Use a centered, table-free pair instead. This complete pair remains **pattern-derived** until the exact snippet is confirmed after Arca save/reload.

```html
<div style="text-align:center;">
  <a href="{URL_A}" target="_self" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;width:40%;margin:4px;padding:13px 6px;background:linear-gradient({ACCENT},{ACCENT});border-radius:8px;text-align:center;"><span style="color:{CTA_TEXT};font-size:13px;font-weight:800;">플러그인 다운로드</span></span></a>
  <a href="{URL_B}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;width:40%;margin:4px;padding:12px 6px;background:linear-gradient({SURFACE},{SURFACE});border:1px solid {BORDER};border-radius:8px;text-align:center;"><span style="color:{TEXT};font-size:13px;font-weight:800;">모듈 다운로드</span></span></a>
</div>
```

The innermost label owns the visible label styling. Do not rely on color declared only on `<a>`: the host link color rendered over the intended CTA color in the supplied Arca screenshot. Avoid adding a decorative outer padding wrapper unless an extra ring is explicitly wanted; that wrapper is a visible border treatment, not a compatibility requirement.

Release Dock CTA (filename chip + primary CTA + link freshness note, for closing bands):

```html
<div style="margin:20px 0 0;padding:24px 18px;background:linear-gradient(180deg,{SURFACE},{BG});border:1px solid {BORDER};border-top:3px solid {ACCENT};text-align:center;">
  <div style="font-size:11px;letter-spacing:3px;font-weight:800;color:{ACCENT};">DOWNLOAD</div>
  <div style="margin-top:10px;"><span style="display:inline-block;padding:4px 11px;border:1px solid {BORDER};background:linear-gradient({BG},{BG});font-family:{FONT_MONO};font-size:12px;color:{TEXT};">module_v1.0.risum</span></div>
  <div style="margin-top:16px;"><a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:13px 38px;background:linear-gradient(135deg,{ACCENT},{ACCENT_DARK});border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,0.22);"><span style="color:{CTA_TEXT};font-size:14px;font-weight:900;letter-spacing:1px;">다운로드 · 새 탭</span></span></a></div>
  <div style="font-size:12px;color:{META};margin-top:10px;">공유 폴더로 연결 · 항상 최신판</div>
</div>
```

<a id="sec-11-1-6-1"></a>
##### 11-1-6-1. 사진과 카드 전체에 링크 걸기

**한 카드에는 목적지 하나**를 둔다. 짧은 버튼은 [11-1-6절](#sec-11-1-6)의 `a > span`을 쓴다. [필름 01](#sec-a-29)에서 사진만 연결한 `a > img`도 작동했지만 `alt`는 사라졌다. 배포할 때는 사진과 목적지를 설명하는 글자를 **같은 `a` 안에** 넣는다.

**사진·제목·안쪽 여백을 함께 누르는 카드** · `pattern-derived`. [청사진 C3](#sec-a-30)에서 확인한 `a > div` 구조다. `{URL}`은 제공받은 목적지, `{IMG_URL}`은 그림 주소다. 링크 하나가 카드 전체를 감싸며 두 번째 링크나 접기 버튼은 바깥에 둔다.

```html
<a href="{URL}" target="_blank" rel="noopener noreferrer"><div style="padding:14px 24% 18px 14px;border:1px solid #4B94BE;border-left:6px solid #1376AC;background:rgba(75,148,190,0.10);">
  <div style="width:160px;max-width:100%;line-height:0;"><img src="{IMG_URL}" alt="등대 사진집 표지" style="max-width:100%;border:0;"></div>
  <div style="margin-top:10px;font-size:17px;font-weight:800;line-height:1.45;">등대 사진집 열기 · 새 탭</div>
</div></a>
```

- 오른쪽 여백은 `div`의 `padding`이다. 링크 **밖의 간격**까지 눌린다는 근거는 없다. 사진·제목·오른쪽 안쪽 여백을 각각 누르고 외부 이동 확인창과 실제 도착을 구분한다.
- `a` 자체의 장식은 빠질 수 있다. 이 예제는 시험의 고정된 밝은 바탕을 옅은 배경으로 바꾸고 링크 글자색을 물려받는다. 게시 후 제목이 두 테마에서 읽히는지 확인한다([10-1-7-1절](#sec-10-1-7-1)).
- 영역마다 다른 주소가 필요하면 사진을 나누어 각각 링크를 걸거나 사진 아래에 목적지별 글자 링크를 둔다. [필름 07](#sec-a-29)에서 `usemap`·`map`·`area`가 모두 사라졌다.


<a id="sec-11-1-7"></a>
#### 11-1-7. 코드 블록 · Code Block

부록 A-9절 E에서 `pre`의 공백과 개행은 남았지만 직접 지정한 스타일은 사라졌다. 테두리·바탕·여백은 바깥 블록에 두고 좁은 화면에서 긴 줄을 점검한다.

```html
<div style="background:linear-gradient(180deg,{CODE_TOP},{CODE_BOTTOM});border:1px solid {BORDER};margin:16px 0;">
  <div style="display:table;width:100%;border-bottom:1px solid {BORDER};">
    <div style="display:table-cell;padding:8px 13px;color:{META};font-family:{FONT_MONO};font-size:11px;">filename.ext</div>
    <div style="display:table-cell;padding:8px 13px;text-align:right;color:{ACCENT};font-family:{FONT_MONO};font-size:10px;">LANG</div>
  </div>
  <div style="padding:16px;color:{CODE_TEXT};font-family:{FONT_MONO};font-size:14px;line-height:1.75;"><pre>첫 줄
  들여쓴 줄</pre></div>
</div>
```

For display-only indentation, use `br` and `&nbsp;`. For copyable plain text with significant spaces, prefer `pre` (Section A-7, A05). Test long lines on a narrow screen because `white-space:pre-wrap` did not survive. Do not place a `code` tag inside `pre`.

<a id="sec-11-1-8"></a>
#### 11-1-8. 한 번에 선택할 노트

**적용 예제 · pattern-derived** · 제목과 사용법은 선택 영역 밖에 둔다. 복사할 부분을 `span` 하나로 묶고 필요한 줄바꿈만 `<br>`로 표시한다. 안쪽에 아이콘이나 장식용 공백을 넣지 않는다.

```html
<div style="margin:12px 0;">
  <div style="margin-bottom:6px;font-weight:700;">PC는 클릭 후 Ctrl+C, 휴대폰은 길게 눌러 선택한 뒤 복사하세요.</div>
  <span class="user-select-all" style="display:block;padding:12px 16px;border-left:4px solid #8888CC;line-height:1.7;background:rgba(128,128,128,0.10);">창가에는 검은 고양이가 잠들어 있다.<br>책갈피에 적힌 암호는 달빛이다.</span>
</div>
```

**직접 선택이 필요할 때** · 원하는 범위를 드래그한다. 한 문단은 세 번 클릭하는 방법도 있으나 끝 개행이 붙을 수 있다. `Ctrl+A`는 문서 전체를 잡을 수 있다. 단순한 색 막대나 가짜 복사 아이콘에는 선택 기능이 없다.

**형식 선택** · 한 문단을 접어 두려면 11-12-1절, 옵션별 조립은 11-13절, 들여쓰기가 중요하면 11-1-7절의 `pre` 예제를 이용한다. `pre` 자체에 선택 클래스를 붙여 같은 동작을 기대하지 않는다.

**원문 보존** · `<`와 `&` 등은 보이는 텍스트가 원문과 일치하도록 한 번만 이스케이프한다. 내용에 중요한 공백은 일반 공백과 줄바꿈 없는 공백을 구별한다. 들여쓰기가 중요한 프롬프트는 일반 텍스트 편집기에 붙여넣어 첫 글자, 마지막 글자, 개행, 공백을 대조한다. 선택 결과만으로 복사 정확성을 보장하지 않는다.

**고정 바탕이 필요한 노트** · 제목과 복사 안내는 테마색을 유지하고, 복사용 `span`에만 밝은 바탕과 3차 A4를 적용한다. 11-1-2절의 예제와 부록 A-22절의 평문을 비교한다. 그림자가 빠질 때 원문이 보이지 않으면 위 기본형으로 되돌린다.

<a id="sec-11-1-9"></a>
#### 11-1-9. 메타 정보 띠 · Meta Strip

```html
<table style="width:100%;border-collapse:collapse;border:0;">
  <tbody>
    <tr style="border:0;">
      <td style="width:33%;padding:10px;border:1px solid {BORDER};text-align:center;color:{TEXT};"><strong>VERSION</strong><br><span style="font-size:12px;color:{META};">1.0</span></td>
      <td style="width:34%;padding:10px;border:1px solid {BORDER};text-align:center;color:{TEXT};"><strong>TYPE</strong><br><span style="font-size:12px;color:{META};">MODULE</span></td>
      <td style="width:33%;padding:10px;border:1px solid {BORDER};text-align:center;color:{TEXT};"><strong>STATUS</strong><br><span style="font-size:12px;color:{META};">READY</span></td>
    </tr>
  </tbody>
</table>
```

Three short metadata cells are acceptable on mobile. Use two cells or stacked rows for longer labels and prose.

<a id="sec-11-1-10"></a>
#### 11-1-10. 그라데이션 테두리 · Gradient Frame

**Status:** verified primitive [EV-ARCA-ALLOW-001]. Gradient `border-image` and rounded corners do not combine reliably; use a square frame.

```html
<div style="border:3px solid {ACCENT};border-image:linear-gradient(45deg,{ACCENT},{ACCENT_DARK}) 1;padding:20px;color:{TEXT};">
  Framed content
</div>
```

<a id="sec-11-1-11"></a>
#### 11-1-11. 한자와 발음 표기 · Ruby / Furigana

```html
<ruby>東<rt>ひがし</rt></ruby><ruby>京<rt>きょう</rt></ruby>
```

<a id="sec-11-1-12"></a>
#### 11-1-12. 변경 내역과 태그 · Semantic Changelog / Tag Row

**Status:** pattern-derived (v7.2). Uses `display:table` on a `div` so tagged patch notes and categorized features align cleanly at 360px with zero table-border risk. Keep text labels (`NEW`, `FIX`, `PERF`) explicit so state is never conveyed by color alone (Section 10-2-8).

```html
<div style="display:table;width:100%;padding:11px 0;border-bottom:1px solid {BORDER};">
  <div style="display:table-cell;width:64px;vertical-align:top;"><span style="display:inline-block;width:52px;padding:3px 0;text-align:center;border:1px solid {ACCENT};border-radius:4px;font-family:{FONT_MONO};font-size:10px;font-weight:900;letter-spacing:1px;color:{ACCENT};">NEW</span></div>
  <div style="display:table-cell;vertical-align:top;font-size:14px;line-height:1.65;color:{TEXT};"><strong style="color:{HEADING};">항목 제목</strong> — 한 줄 설명, 모바일에서 줄이 바뀌어도 태그 아래로 떨어지지 않음</div>
</div>
```

<a id="sec-11-1-13"></a>
#### 11-1-13. 지표 변화량과 막대 게이지 · Metric Delta and Bar Gauge

**Status:** pattern-derived (v7.2). Use for performance benchmarks, patch reductions, or character stats. Always pair a bar gauge with its numeric text label (Section 10-2-8) and keep `&nbsp;` inside the filled bar.

```html
<div style="padding:16px 18px;background:linear-gradient(165deg,{SURFACE},{BG});border:1px solid {BORDER};border-top:2px solid {ACCENT};">
  <div style="display:table;width:100%;">
    <div style="display:table-cell;vertical-align:bottom;">
      <div style="font-size:11px;font-weight:800;letter-spacing:1px;color:{META};">배경 CSS 크기</div>
      <div style="margin-top:4px;"><span style="font-family:{FONT_MONO};font-size:28px;line-height:1.1;font-weight:900;color:{HEADING};">132KB</span> <span style="font-family:{FONT_MONO};font-size:12px;color:{META};">이전 824KB</span></div>
    </div>
    <div style="display:table-cell;width:72px;vertical-align:bottom;text-align:right;"><span style="display:inline-block;padding:3px 8px;border:1px solid {ACCENT};border-radius:4px;font-family:{FONT_MONO};font-size:11px;font-weight:900;color:{ACCENT};">-84%</span></div>
  </div>
  <div style="padding:1px;margin-top:12px;background:linear-gradient(90deg,{BG},{BG});border:1px solid {BORDER};border-radius:5px;font-size:0;line-height:0;">
    <div style="width:16%;height:6px;background:linear-gradient(90deg,{ACCENT},{ACCENT_DARK});border-radius:3px;font-size:0;line-height:0;">&nbsp;</div>
  </div>
</div>
```

---

<a id="sec-11-2"></a>
### 11-2. 시선을 끄는 연출법 · Impact Recipe Library

Impact recipes are compact visual moves, not required components or complete templates. Select them through the Scene Plan and Visual Ambition. All recipes below are **pattern-derived and production-eligible**; apply Chapter 06 and any local caution when implementing them.

Staging diagnostics — ask these about each scene instead of counting recipes:

- **Who shouts?** In the first screen, exactly one element should win. If the title, a version badge, and the download button shout at the same strength, shrink or quiet the losers; do not add another effect.
- **Do the parts form one move?** A huge title, a black band, and wide margins can together be one cover. Judge whether they read as one composition, not how many recipes they are.
- **Does it read flat?** If a scene planned as medium or loud reads flat, strengthen the winning element (more scale, more empty space around it, a stronger material) rather than accepting the flat result. Under-staging a planned peak is as much a failure as over-decorating a calm scene.
- **Does the next scene breathe?** After a loud scene, the following one is calmer so the peak keeps its force.

| Function | Visual move | Best for | Compact recipe | Avoid |
|---|---|---|---|---|
| Hero | Giant Number Hero | Version introductions, chapter numbers, meaningful statistics | 30/70 or stacked composition; 56–88px number; quiet metadata; one strong divider | Inventing a meaningless number or crushing long text into a narrow split |
| Hero | Editorial Cover Stage | Major introductions, character releases, reports | Masthead or issue label; generous 40–64px breathing room; one large title; version chips (a deck only when supplied, Section 5-12); restrained rules | Repeating cover-scale treatment for every section |
| Hero | Poster Title Band | Announcements, launches, dramatic premises | Full-width ink or accent band; 30–44px title; chips or a supplied subtitle; one supporting motif | Long prose inside a saturated band or relying on glow alone |
| Transition | Quiet Chapter Break | Long guides, stories, multi-part documentation | 32–48px breathing zone; compact chapter label; symmetric or asymmetric rule; clear next-section title | Adding false chapters merely for decoration |
| Transition | Material Shift Bridge | Moving between premise, features, examples, and cautions | Keep the palette family; change one surface material; add a short transition label or divider | Switching to an unrelated design family or changing several materials at once |
| Emphasis | Pull Quote Stage | Core promise, testimonial, lore line, decisive warning | 22–30px quote; one edge rule or framed surface; compact attribution; strong whitespace | Enlarging ordinary body copy or using multiple competing quotes together |
| Emphasis | Dossier Stamp Alert | Compatibility notes, classifications, verification status | Inline-block serial or stamp; 2px border; spaced label; paired explanatory text | Defaulting every archive to red `CLASSIFIED` or conveying meaning by color alone |
| Navigation | Folder Tree Route | Module maps, file bundles, nested topics | Monospace labels; shallow indentation; `br` and `&nbsp;` only where preservation matters; one active route marker | Fake interactive navigation, deep nesting, or invented filenames |
| Metadata | Status Rail / Lower Third | Releases, broadcasts, system summaries | Two or three short cells; textual state labels; one narrow signal band; explicit borders | Four dense prose columns, color-only states, or permanent breaking-news intensity |
| Finale | Ticket Cutline CTA | Downloads, event links, release handoffs | Compact serial; dashed separator; one anchor-wrapped padded child; use a vertical variant for long mobile content | Fixed 68/32 split with long labels or multiple equal-priority CTAs |
| Finale | Download Finale | Asset packs, tools, updates | Generous closing space; filename and version; one primary CTA; short compatibility note | Repeating the hero, hiding the filename, or surrounding the CTA with unrelated badges |
| Finale | Credits / Release Footer | Attribution, closing notes, version history | Centered or editorial sequence; muted but readable metadata; one closing rule or motif | Tiny low-contrast credits or an ornate footer larger than the main content |

Use a recipe because it performs a visual function in the scene. Do not add one merely to increase the count. In Showcase mode, prefer one or two strong recipes over many weak effects.

---

<a id="sec-11-3"></a>
### 11-3. 기본 디자인 예시 9종 · Concrete Aesthetic Baselines

These mini compositions calibrate color-role separation, Korean typography, and first-viewport hierarchy. They are **pattern-derived and production-eligible**, not default templates or proof of aesthetic superiority. Do not copy a complete palette merely because it is concrete; adapt its role logic to the content and reject it when the source points elsewhere.

#### B1 — 현대적인 중립색 · Contemporary Neutral

Palette: `BG #eef3f8 / SURFACE #ffffff / TEXT #253247 / BORDER #b8c6d6 / ACCENT #245fcc`  
Primary move: Editorial Cover Stage. Why it works: 차가운 중성 면을 명확히 분리하고 선명한 파랑 하나로 위계를 만듭니다. Failure signs: 콘텐츠 모티프 없는 범용 소프트웨어 파랑, 테두리 카드의 과도한 반복.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(160deg,#eef3f8,#f8fafc);border:1px solid #b8c6d6;color:transparent;text-shadow:0 0 0 #253247;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;background-color:rgba(0,0,0,0.004);">
  <div style="padding:42px 30px 34px;border-bottom:1px solid #b8c6d6;">
    <div style="font-size:11px;letter-spacing:3px;color:transparent;text-shadow:0 0 0 #245fcc;font-weight:800;background-color:rgba(0,0,0,0.004);">MODULE · v2.1</div>
    <div style="font-size:36px;line-height:1.25;color:transparent;text-shadow:0 0 0 #142033;font-weight:900;margin-top:10px;background-color:rgba(0,0,0,0.004);">채팅 번역 보조<br>모듈</div>
    <div style="max-width:620px;font-size:14px;line-height:1.85;color:transparent;text-shadow:0 0 0 #526176;margin-top:15px;background-color:rgba(0,0,0,0.004);">RisuAI · 한영 번역 · 토글 3종</div>
  </div>
  <div style="padding:24px 30px;background:linear-gradient(180deg,#ffffff,#fbfcfe);border-top:4px solid #245fcc;">
    <div style="font-size:17px;font-weight:800;color:transparent;text-shadow:0 0 0 #142033;background-color:rgba(0,0,0,0.004);">주요 기능</div>
    <div style="font-size:14px;line-height:1.8;color:transparent;text-shadow:0 0 0 #253247;margin-top:7px;background-color:rgba(0,0,0,0.004);">번역 켜기·끄기 — 입력창 옆 토글 하나</div>
  </div>
</div>
```

#### B2 — 흑백 편집물 · Editorial Monochrome

Palette: `BG #f2f1ed / SURFACE #fffefa / TEXT #282b30 / BORDER #b8b6af / ACCENT #111827`  
Primary move: Giant Number Hero. Why it works: 힘을 색 대신 숫자 크기, 검정 잉크, 비대칭 여백에서 얻습니다. Failure signs: 의미 없는 거대 숫자, 한글과 영문 세리프의 불일치, 누런 중간색 남용.

```html
<div style="max-width:860px;margin:0 auto;background:linear-gradient(165deg,#f2f1ed,#fffefa);border-top:5px solid #111827;border-bottom:1px solid #b8b6af;color:transparent;text-shadow:0 0 0 #282b30;font-family:'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif;background-color:rgba(0,0,0,0.004);">
  <div style="padding:30px 28px 22px;border-bottom:1px solid #b8b6af;">
    <span style="font-size:68px;line-height:1;color:transparent;text-shadow:0 0 0 #111827;font-weight:900;background-color:rgba(0,0,0,0.004);">2.4</span>
    <span style="display:inline-block;font-size:10px;letter-spacing:3px;color:transparent;text-shadow:0 0 0 #666a70;margin-left:12px;background-color:rgba(0,0,0,0.004);">PATCH</span>
  </div>
  <div style="padding:30px 28px 34px;">
    <div style="font-size:29px;line-height:1.35;color:transparent;text-shadow:0 0 0 #202329;font-weight:800;background-color:rgba(0,0,0,0.004);">아이템 도감 패치노트</div>
    <div style="font-size:14px;line-height:1.9;color:transparent;text-shadow:0 0 0 #4d5158;margin-top:12px;background-color:rgba(0,0,0,0.004);">추가 3 · 수정 5 · 버그 수정 2</div>
  </div>
</div>
```

#### B3 — 따뜻한 재질과 선명한 초점 · Warm Material with Crisp Focus

Palette: `BG #d9bd91 / SURFACE #fffaf0 / TEXT #3d332a / BORDER #b58d5b / ACCENT #b64032`  
Primary move: Material Shift Bridge. Why it works: 보드와 종이의 명도를 분리하고 붉은 잉크 하나로 초점을 만듭니다. Failure signs: 배경·카드·테두리가 모두 비슷한 베이지, 갈색 글자 다섯 종류, 금색을 고급스러움의 증거로 사용.

```html
<div style="max-width:880px;margin:0 auto;padding:28px;background:linear-gradient(145deg,#d9bd91,#d1ad78);border:1px solid #b58d5b;box-shadow:inset 0 0 46px rgba(91,58,25,0.18);color:transparent;text-shadow:0 0 0 #3d332a;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;background-color:rgba(0,0,0,0.004);">
  <div style="background:linear-gradient(170deg,#fffaf0,#fff6e7);border:1px solid #b58d5b;padding:30px 28px;box-shadow:0 8px 18px rgba(73,48,24,0.20);">
    <div style="display:inline-block;padding:5px 9px;border:2px solid #b64032;color:transparent;text-shadow:0 0 0 #b64032;font-size:10px;font-weight:900;letter-spacing:2px;background-color:rgba(0,0,0,0.004);">RELEASE NOTE</div>
    <div style="font-size:30px;line-height:1.3;color:transparent;text-shadow:0 0 0 #2f2923;font-weight:900;margin-top:14px;background-color:rgba(0,0,0,0.004);">산골 찻집의 세 사람</div>
    <div style="font-size:14px;line-height:1.9;color:transparent;text-shadow:0 0 0 #4b4036;margin-top:11px;background-color:rgba(0,0,0,0.004);">봇 1종 · 첫 메시지 4종 · 이미지 12장</div>
  </div>
</div>
```

#### B4 — 분위기를 살린 어두운 바탕 · Atmospheric Dark

Palette: `BG #07111f / SURFACE #10233a / TEXT #d9e8f4 / BORDER #31516d / ACCENT #55c7d9`  
Primary move: Pull Quote Stage. Why it works: 검푸른 세 단계와 밝은 청록 한 점으로 깊이를 만듭니다. Failure signs: 모든 글자가 청록색, 과도한 glow, 터미널 문법과 심해 문법의 무의미한 혼합.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(160deg,#07111f,#10233a,#081522);border:1px solid #31516d;color:#d9e8f4;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;box-shadow:inset 0 0 42px rgba(2,8,16,0.48);">
  <div style="padding:38px 30px 28px;border-bottom:1px solid #31516d;">
    <div style="font-size:10px;letter-spacing:4px;color:#55c7d9;font-weight:800;">해저 관측소 · 로그 07</div>
    <div style="font-size:34px;line-height:1.25;color:#f1f8fc;font-weight:900;margin-top:12px;">수심 4,000m의 마지막 교신</div>
  </div>
  <div style="margin:24px 30px 30px;padding:20px 22px;background:linear-gradient(90deg,#10233a,#0b1b2d);border-left:4px solid #55c7d9;">
    <div style="font-size:21px;line-height:1.55;color:#eef9fc;font-weight:700;">“여기는 7번 관측소. 아직 불이 켜져 있다.”</div>
    <div style="font-size:12px;color:#c0d0e0;margin-top:10px;">첫 메시지 발췌 · 관측 일지</div>
  </div>
</div>
```

#### B5 — 선명한 시스템 화면 · Vivid System

Palette: `BG #10131c / SURFACE #1c2331 / TEXT #edf2f8 / BORDER #43506a / ACCENT #f3a712`  
Primary move: Status Rail / Lower Third. Why it works: 거의 무채색인 시스템 면 위에 호박색 신호만 제한적으로 사용합니다. Failure signs: 모든 셀을 강조색으로 채우기, 상태를 색으로만 구분하기, 작은 메타데이터를 지나치게 촘촘하게 배치하기.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(160deg,#10131c,#1c2331);border:2px solid #43506a;color:#edf2f8;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="background:linear-gradient(90deg,#d88d00,#f3a712);padding:9px 18px;color:transparent;text-shadow:0 0 0 #17130a;font-size:11px;font-weight:900;letter-spacing:3px;background-color:rgba(0,0,0,0.004);">SYSTEM · READY · v1.3</div>
  <div style="padding:28px 26px 22px;">
    <div style="font-size:31px;line-height:1.25;color:#ffffff;font-weight:900;">상태창 모듈</div>
    <div style="font-size:14px;line-height:1.8;color:#c7d0dc;margin-top:10px;">체력·호감도·소지품을 채팅 위에 표시</div>
  </div>
  <table style="width:100%;border-collapse:collapse;border:0;">
    <tbody><tr style="border:0;">
      <td style="width:50%;padding:13px 16px;border:1px solid #43506a;color:#edf2f8;"><strong>지원</strong><br><span style="font-size:11px;color:#aeb9c8;">RisuAI 최신판</span></td>
      <td style="width:50%;padding:13px 16px;border:1px solid #43506a;color:#edf2f8;"><strong>설치</strong><br><span style="font-size:11px;color:#aeb9c8;">모듈 파일 1개</span></td>
    </tr></tbody>
  </table>
</div>
```

#### B6 — 유사색 두 가지로 만든 깊이 · Dual-Tone Depth (analogous two-hue)

Palette: `BG #0a1230 / SURFACE #0d1840 / TEXT #c0d0e0 / BORDER #2a3f6e / ACCENT #7fd4e8 / ACCENT2 #8a6ad8`  
Primary move: Material Shift Bridge. Why it works: 같은 차가운 색온도 안에서 청록(주 신호)과 보라(보조 신호)가 약 60° analogous 관계로 위계를 나눕니다. ACCENT2는 특정 정보 역할(강조 섹션·콜아웃 라인)에만 배치합니다. Failure signs: 두 색을 같은 역할에 섞어 쓰기, 보조색이 주 신호보다 넓은 면적 차지, 세 번째 색의 무단 난입.

```html
<div style="max-width:900px;margin:0 auto;background:linear-gradient(165deg,#0a1230,#0d1840,#091026);border:1px solid #2a3f6e;color:#c0d0e0;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="padding:36px 30px 26px;border-bottom:1px solid #2a3f6e;">
    <div style="font-size:10px;letter-spacing:4px;color:#7fd4e8;font-weight:800;">심해 항로 · 시나리오 팩</div>
    <div style="font-size:33px;line-height:1.25;color:#eef6fb;font-weight:900;margin-top:12px;">항로 기록 12편</div>
    <div style="font-size:14px;line-height:1.85;color:#93a8c4;margin-top:12px;">시나리오 12편 · 분기 엔딩 4종</div>
  </div>
  <div style="margin:22px 30px;padding:18px 20px;background:linear-gradient(90deg,rgba(138,106,216,0.14),rgba(138,106,216,0.04));border-left:3px solid #8a6ad8;">
    <div style="font-size:11px;letter-spacing:3px;color:#b9a3f2;font-weight:800;">주의 · 분기 엔딩</div>
    <div style="font-size:14px;line-height:1.8;color:#c0d0e0;margin-top:7px;">엔딩 B·D는 2장 선택지에서만 열림</div>
  </div>
  <div style="padding:0 30px 28px;text-align:center;">
    <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:12px 30px;background:linear-gradient(135deg,#0d1840,#091026);border:2px solid #7fd4e8;border-radius:6px;color:#7fd4e8;font-size:14px;font-weight:800;">Download · 새 탭</span></a>
  </div>
</div>
```

#### B7 — 역할별 세 가지 색을 쓴 카탈로그 · Triadic Catalog (three meaning-assigned hues)

Palette: `BG #14121c / SURFACE #1e1b2a / TEXT #e8e4f0 / BORDER #3d3752 / ACCENT #f0a840 (공격) / ACCENT2 #4ec9b0 (지원) / ACCENT3 #e06c9f (특수)`  
Primary move: Status Rail / Lower Third. Why it works: 세 색이 각각 카테고리 의미를 지고 카드 테두리·라벨에만 나타나며, 배경과 본문은 무채색에 가깝게 유지됩니다. Failure signs: 의미 없는 3색 배치, 본문 프로즈에 카테고리색 사용, 색으로만 카테고리를 구분(텍스트 라벨 생략).

```html
<div style="max-width:900px;margin:0 auto;padding:22px;background:linear-gradient(160deg,#14121c,#1e1b2a);border:1px solid #3d3752;color:#e8e4f0;font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="font-size:24px;font-weight:900;color:#f5f2fa;margin-bottom:4px;">등장인물</div>
  <div style="font-size:12px;color:#9c93b8;margin-bottom:16px;">공격형 2 · 지원형 2 · 특수 1</div>
  <table style="width:100%;border-collapse:separate;border-spacing:12px 0;border:0;">
    <tbody>
      <tr style="border:0;">
        <td style="width:50%;vertical-align:top;padding:16px;background:linear-gradient(165deg,#241d15,#1e1b2a);border:1px solid #f0a840;">
          <span style="display:inline-block;padding:3px 8px;border:1px solid #f0a840;color:#f0a840;font-size:10px;font-weight:800;letter-spacing:2px;">공격형</span>
          <div style="font-size:16px;font-weight:800;color:#f5f2fa;margin-top:9px;">레아</div>
          <div style="font-size:13px;line-height:1.75;color:#cfc8de;margin-top:6px;">근접 돌격 — 첫 턴 선공</div>
        </td>
        <td style="width:50%;vertical-align:top;padding:16px;background:linear-gradient(165deg,#14211f,#1e1b2a);border:1px solid #4ec9b0;">
          <span style="display:inline-block;padding:3px 8px;border:1px solid #4ec9b0;color:#4ec9b0;font-size:10px;font-weight:800;letter-spacing:2px;">지원형</span>
          <div style="font-size:16px;font-weight:800;color:#f5f2fa;margin-top:9px;">미나</div>
          <div style="font-size:13px;line-height:1.75;color:#cfc8de;margin-top:6px;">회복 담당 — 동료 체력 표시</div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

#### B8 — 밝은 종이와 짙은 잉크 · Light Paper with Dark Ink

Palette: `BG #e3d9c2 / SURFACE #fffdf6 / TEXT #1d2740 / BORDER #d8ccb0 / ACCENT #d23f2f / ACCENT2 #2f5bd3`  
**구성 원리** · 큰 숫자와 형광펜 강조를 조합한다. 크림 바탕에 남색 글자는 10-1-7-1절의 3차 A4로 표시한다. 숫자와 형광펜이 겹치는 부분의 대비, 저장 뒤 글자 누락, 작은 본문을 확인한다.

```html
<div style="max-width:880px;margin:0 auto;padding:14px;background:linear-gradient(135deg,#e7dfcb,#d9cdb0);border:1px solid #c9b994;color:transparent;text-shadow:0 0 0 #1d2740;background-color:rgba(0,0,0,0.004);font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="background:linear-gradient(170deg,#fffdf6,#f8f2e2);border:1px solid #d8ccb0;padding:36px 22px;text-align:center;">
    <span style="display:inline-block;padding:0 14px;background:linear-gradient(180deg,rgba(210,63,47,0) 58%,rgba(210,63,47,0.3) 58%,rgba(210,63,47,0.3) 88%,rgba(210,63,47,0) 88%);"><span style="font-size:88px;line-height:1;font-weight:900;color:transparent;text-shadow:0 0 0 #1d2740;background-color:rgba(0,0,0,0.004);">1.0</span></span>
    <div style="font-size:24px;font-weight:900;color:transparent;text-shadow:0 0 0 #1d2740;background-color:rgba(0,0,0,0.004);margin-top:16px;">여름 방학 일기장</div>
    <div style="font-size:14px;color:transparent;text-shadow:0 0 0 #4a5368;background-color:rgba(0,0,0,0.004);margin-top:6px;">봇 1종 · 첫 메시지 3종</div>
  </div>
</div>
```

#### B9 — 어두운 머리말과 밝은 본문 · Mixed-Polarity Editorial (Dark Cap + Light Paper)

Palette: `DARK_CAP #131926 / PAPER #fbfaf6 / INK #191e2b / BORDER #191e2b / ACCENT #d94a38`  
**구성 원리** · 짙은 표지는 일반 글자색을 쓰고 밝은 본문에만 3차 A4를 적용한다. 두 구역의 강조색과 정렬을 맞추고 표지에 본문 그림자가 상속되지 않게 한다.

```html
<div style="max-width:880px;margin:0 auto;border:2px solid #191e2b;background:linear-gradient(180deg,#fbfaf6,#f4f0e8);font-family:'Pretendard','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;">
  <div style="padding:32px 24px 26px;background:linear-gradient(160deg,#131926,#1f293d);border-bottom:4px solid #d94a38;">
    <div style="font-family:'Consolas','Monaco','Courier New',monospace;font-size:11px;letter-spacing:3px;color:#f3a871;font-weight:800;">GUIDE · v2.0</div>
    <div style="font-family:'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif;font-size:36px;line-height:1.18;font-weight:900;letter-spacing:-1px;color:#ffffff;margin-top:10px;">도서관 사서의<br>금서 목록</div>
  </div>
  <div style="padding:22px 24px 24px;border-left:6px solid #d94a38;">
    <div style="font-size:16px;font-weight:900;color:transparent;text-shadow:0 0 0 #191e2b;background-color:rgba(0,0,0,0.004);">구성 요약</div>
    <div style="font-size:14px;line-height:1.75;color:transparent;text-shadow:0 0 0 #454c5e;background-color:rgba(0,0,0,0.004);margin-top:6px;">본편 1종 · 금서 로어북 24편 · 다크모드 대응</div>
  </div>
</div>
```

---

<a id="sec-11-4"></a>
### 11-4. 장식 기법 모음 · Expressive Technique Library

These compact examples adapt the styling vocabulary in Chapter 06. Each composition is pattern-derived. Apply the color checks in Section 10-1 and check the final result in the editor.

#### C1 — 네온과 빛 번짐 · Neon and Glow

```html
<span style="text-shadow:0 0 8px #ff00ff,0 0 20px #ff00ff,0 0 40px #ff00ff;color:#fff;background:#111;padding:4px 12px;display:inline-block;border-radius:4px;">Neon text</span>

<span style="display:inline-block;padding:12px 24px;box-shadow:0 0 15px #ff6b6b,0 0 30px rgba(255,107,107,0.5);background:#111;color:#fff;border-radius:8px;">Glow box</span>

<span style="display:inline-block;padding:10px 20px;box-shadow:0 0 0 2px #fff,0 0 0 4px #0ff,0 0 20px #0ff;background:#111;color:#fff;border-radius:6px;">Ring box</span>
```

Swap the hues for source-derived colors. Keep pure-neon surfaces a small fraction of the page; a glow that covers everything signals nothing.

#### C2 — 상자 그림자 겹치기 · Layered Box-Shadow Vocabulary

```text
/* Soft paper depth */   box-shadow: 0 2px 8px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.2);
/* Neon aura */          box-shadow: 0 0 15px #6c5ce7, 0 0 40px rgba(108,92,231,0.3);
/* Inset carved */       box-shadow: inset 0 2px 8px rgba(0,0,0,0.6), inset 0 -1px 4px rgba(255,255,255,0.05);
/* Double ring */        box-shadow: 0 0 0 2px #fff, 0 0 0 5px #e74c3c, 0 0 20px rgba(231,76,60,0.4);
/* Physical object */    box-shadow: 0 2px 4px rgba(0,0,0,0.4), inset 2px 2px 2px rgba(255,255,255,0.6), inset -2px -2px 3px rgba(0,0,0,0.25);
/* Vignette + frame */   box-shadow: inset 0 0 120px rgba(90,60,25,0.35), inset 0 0 0 14px rgba(120,82,38,0.55);
```

#### C3 — 글자 그림자로 개성 주기 · Text-Shadow Identity

아래 장식은 일반 글자용이다. 3차 A4에서 `text-shadow`를 다른 값으로 덮어쓰면 읽을 수 있는 획이 사라질 수 있다. 장식과 본문을 분리한다.

```text
/* Divine glow */        text-shadow: 0 0 12px #ffd700, 0 0 30px rgba(255,215,0,0.4);
/* Engraved */           text-shadow: 0 1px 0 #000, 0 -1px 0 #333;
/* Corrupted / glitch */ text-shadow: 2px 0 #f00, -2px 0 #0ff;
/* Terminal phosphor */  text-shadow: 0 0 5px currentColor;
```

#### C4 — 그라데이션 구분선 · Gradient Divider Lines

```html
<div style="height:1px;background:linear-gradient(90deg,rgba(0,0,0,0),{ACCENT},rgba(0,0,0,0));margin:16px 0;font-size:0;line-height:0;">&nbsp;</div>

<div style="height:2px;background:linear-gradient(90deg,rgba(0,0,0,0),{ACCENT_DARK},{ACCENT},{ACCENT_DARK},rgba(0,0,0,0));margin:24px 0;font-size:0;line-height:0;">&nbsp;</div>
```

Decorative dividers are empty elements: keep the `&nbsp;` with `font-size:0;line-height:0;` so the editor does not remove them (Section 6-3).

#### C5 — 그라데이션 테두리 버튼 · Gradient Border Button

Outer `padding:2px` with a gradient background forms a gradient border; the inner surface covers the center. Outer `border-radius` should exceed the inner by 2px. Keep the anchor rule from Section 11-1-6: the styled surfaces live on children inside the `<a>`, never on the anchor itself.

```html
<div style="text-align:center;padding:20px 0;">
  <a href="{URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;"><span style="display:inline-block;padding:2px;border-radius:14px;background:linear-gradient(135deg,{ACCENT},{ACCENT_DARK});"><span style="display:inline-block;padding:12px 40px;border-radius:12px;background:linear-gradient({SURFACE},{SURFACE});color:{ACCENT};font-size:14px;font-weight:700;letter-spacing:1px;">Download · 새 탭</span></span></a>
</div>
```

#### C6 — 코드 구문별 강조색 · Syntax Highlight Roles (for Section 11-1-7 code blocks)

Four roles keep displayed code readable without turning it into confetti:

- keyword → red family (`#ff5555` / `#ff7b72`)
- string → amber (`#fbbf24`) or pale blue (`#a5d6ff`)
- function / identifier → the document `ACCENT`
- comment → muted gray (`#5a5a5a`–`#666`)

---

<a id="sec-11-5"></a>
### 11-5. 원하는 효과로 기법 찾기 · Technique Index by Visible Effect

Find a technique by what the reader should experience, then copy the snippet. Each entry obeys the Core Card. **Status** follows Section 6-6; `viewer-pass` means local desktop, 360px, and dark-replica rendering passed, not Arca save/reload. Techniques marked *decorative only* must never carry required information: if the effect is stripped, the text must still read.

| Reader experience | Technique | Status |
|---|---|---|
| Anticipation before reveal | Sealed `details` (D1) | pattern-derived (v7.2); `details/summary` primitive verified [EV-ARCA-ALLOW-001] |
| "A new chapter starts here" | First-syllable drop (D2) | pattern-derived (v7.2) |
| A breath between scenes | Ornament rule (D3) | pattern-derived (v7.2) |
| A label that straddles a frame edge | Overhang tab via negative `margin` (D4) | viewer-pass; negative `margin-top` confirmed on Arca [EV-ARCA-RADIUS-012] |
| Light falling on a dark surface | Layered gradients in one `background` (D5) | viewer-pass for the legacy example. Layered backgrounds retained in other tests (Section A-7 F, Section A-17). |
| A ribbon or flag end | Border-triangle swallowtail (D6) | viewer-pass |
| Stars and rivets | Offset `box-shadow` dots (D7) | viewer-pass for the legacy example. See Section A-17 I for a related saved pattern. |
| Hazard tape and scanlines | `repeating-linear-gradient` with fallback (D8) | viewer-pass for the legacy example. Related stripes retained in Section A-7 F and Section A-17 G. |
| Crisp print / zine card lift | Hard-offset `box-shadow` (D9) | pattern-derived (v7.2); `box-shadow` primitive verified [EV-ARCA-ALLOW-001] |
| Book-plate or tarot double border | Single-div inset mat frame (D10) | viewer-pass; multi-inset `box-shadow` verified [EV-ARCA-ALLOW-001] |
| Color-block bar or horizon band | Hard-stop `linear-gradient` (D11) | viewer-pass; `linear-gradient` primitive verified [EV-ARCA-ALLOW-001] |
| Pen highlight behind big title/number | Marker highlighter underline (D12) | pattern-derived (v7.2); `linear-gradient` primitive verified [EV-ARCA-ALLOW-001] |
| Proof sheet / blueprint framing | Viewfinder corner crop marks (D13) | pattern-derived (v7.2); `display:table` + `&nbsp;` |
| Architectural chapter break | Hairline-flanked chapter header (D14) | viewer-pass; `display:table` + `&nbsp;` |

#### D1 — 봉인된 접기 · Sealed `details`

See Section 8-2-2 for the paper variant with a written disclosure cue. The written cue stays visible when the fold opens. Use Section 11-1-2 for a native marker. Keep installation steps, warnings and downloads visible.

#### D2 — 첫 음절 크게 쓰기 · First-Syllable Drop

```html
<div style="padding:18px 20px;background:linear-gradient(175deg,#fffaf0,#f6ecd6);font-family:'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif;color:transparent;text-shadow:0 0 0 #2a1f14;background-color:rgba(0,0,0,0.004);"><span style="font-size:44px;line-height:1;font-weight:900;color:transparent;text-shadow:0 0 0 #b8473b;background-color:rgba(0,0,0,0.004);">첫</span><span style="font-size:20px;font-weight:800;color:transparent;text-shadow:0 0 0 #2a1f14;background-color:rgba(0,0,0,0.004);"> 번째 편지</span></div>
```

#### D3 — 장식 구분선 · Ornament Rule

```html
<div style="padding:22px 0;background:linear-gradient(175deg,#fffaf0,#f6ecd6);text-align:center;font-size:12px;letter-spacing:8px;color:transparent;text-shadow:0 0 0 #b8473b;background-color:rgba(0,0,0,0.004);">&#9472;&#9472;&#9472; &#10022; &#9472;&#9472;&#9472;</div>
```

Use the post's own motif glyph when one exists (a single-code-point symbol, never a ZWJ emoji).

#### D4 — 가장자리 밖으로 나온 탭 · Overhang Tab

The tab's background repeats the surface behind the frame so it appears to cut the border line. It only works inside a wrapper whose background you control; on the bare Arca page the theme color is unknown.

```html
<div style="padding:20px;background:linear-gradient(180deg,#0b1020,#0e1530);">
  <div style="margin-top:12px;border:1px solid #f2a541;padding:0 18px 18px;">
    <div style="margin-top:-11px;"><span style="display:inline-block;padding:2px 10px;background:linear-gradient(180deg,#0b1020,#0b1020);color:#f2a541;font-size:12px;font-weight:800;letter-spacing:3px;">CHAPTER 02</span></div>
    <div style="font-size:15px;color:#d8deef;margin-top:10px;">막차 운전사에게 — 첫 메시지 B</div>
  </div>
</div>
```

#### D5 — 빛 겹치기 · Layered Light

```html
<div style="padding:40px 24px;background:linear-gradient(180deg,#0b1020,#121a36);background:radial-gradient(circle at 18% 0%,rgba(255,193,99,0.32),rgba(255,193,99,0) 55%),linear-gradient(180deg,#0b1020,#121a36);color:#ffffff;font-size:34px;font-weight:900;">심야 우편국</div>
```

The first gradient provides a fallback only if its declaration also survives. Keep a legible label outside the decorative layer.

#### D6 — 제비꼬리 모양 리본 · Swallowtail Ribbon End

Label height = `line-height` + vertical padding (18 + 6 + 6 = 30px); the two triangle borders must add up to it (15 + 15).

```html
<span style="display:inline-block;padding:6px 12px 6px 16px;line-height:18px;font-size:12px;font-weight:900;letter-spacing:2px;background:linear-gradient(#b8473b,#b8473b);color:#fff6ea;vertical-align:top;">NEW LETTER</span><span style="display:inline-block;width:0;height:0;border-top:15px solid #b8473b;border-bottom:15px solid #b8473b;border-right:12px solid transparent;font-size:0;line-height:0;vertical-align:top;">&nbsp;</span>
```

#### D7 — 그림자로 점 복제하기 · Offset-Shadow Dots

One small dot plus shadows at offsets draws a constellation, a rivet row, or punch holes. Reserve the space the shadows occupy with `margin-right`.

```html
<span style="display:inline-block;width:4px;height:4px;border-radius:50%;background:linear-gradient(#ffffff,#ffffff);box-shadow:16px -6px 0 #ffffff,32px 5px 0 rgba(255,255,255,0.7),50px -9px 0 #ffffff,68px 3px 0 rgba(255,255,255,0.6);margin:10px 72px 10px 0;font-size:0;line-height:0;">&nbsp;</span>
```

#### D8 — 대체 배경을 둔 경고 테이프 · Hazard Tape with Fallback

```html
<div style="height:14px;background:linear-gradient(90deg,#f2c230,#f2c230);background:repeating-linear-gradient(45deg,#f2c230 0px,#f2c230 12px,#1a1a1a 12px,#1a1a1a 24px);font-size:0;line-height:0;">&nbsp;</div>
```

A solid band can remain if the first declaration survives. Check the stored value when duplicate declarations matter.

#### D9 — 또렷한 인쇄물 그림자 · Hard-Offset Editorial Shadow

Zero blur (`5px 5px 0`) gives print, indie-zine, comic, and retro-OS tactility without muddy drop shadows. Keep the outer margin generous enough so the offset is not clipped.

```html
<div style="padding:18px;background:linear-gradient(180deg,#f5efe4,#ebe2d2);">
  <div style="padding:18px 20px;background:linear-gradient(180deg,#ffffff,#faf7f0);border:2px solid #161b2e;box-shadow:5px 5px 0 #161b2e;color:transparent;text-shadow:0 0 0 #161b2e;background-color:rgba(0,0,0,0.004);">
    <div style="font-size:15px;font-weight:900;color:transparent;text-shadow:0 0 0 #161b2e;background-color:rgba(0,0,0,0.004);">하드 오프셋 카드</div>
    <div style="font-size:13px;color:transparent;text-shadow:0 0 0 #4a5266;background-color:rgba(0,0,0,0.004);margin-top:6px;">번짐 없는 그림자로 인쇄물·포스터 질감</div>
  </div>
</div>
```

#### D10 — 요소 하나로 만든 이중 액자 · Single-Div Double-Mat Frame

One outer `border` plus two `inset` `box-shadow` rings draws a book-plate, certificate, or tarot frame in a single element.

```html
<div style="padding:26px 22px;background:linear-gradient(170deg,#18131d,#231b2b);border:1px solid #d4af68;box-shadow:inset 0 0 0 5px #18131d,inset 0 0 0 6px rgba(212,175,104,0.65);text-align:center;">
  <div style="font-size:11px;letter-spacing:4px;color:#d4af68;font-weight:800;">ARCANA · VII</div>
  <div style="font-family:'Noto Serif KR','Nanum Myeongjo','AppleMyungjo','Batang',serif;font-size:24px;font-weight:900;color:#f8f1e1;margin-top:8px;">이중 매트 프레임</div>
</div>
```

#### D11 — 경계가 뚜렷한 색 띠와 수평 분할 · Hard-Stop Color-Bar and Split Horizon

Matching consecutive stop positions (`33%` → `33%`) inside a standard `linear-gradient()` draws razor-sharp color stripes or a two-tone backdrop without needing `repeating-linear-gradient`.

```html
<div style="height:6px;background:linear-gradient(90deg,#11a3d0 0%,#11a3d0 25%,#d6246e 25%,#d6246e 50%,#f3d21b 50%,#f3d21b 75%,#17161b 75%,#17161b 100%);font-size:0;line-height:0;">&nbsp;</div>
```

#### D12 — 형광펜 밑줄 · Marker Highlighter Underline

A vertical hard-stop `linear-gradient()` paints a translucent highlighter band across the lower third of a display word or number. Use Test 03 A4 on the underlying light paper (Section 10-1-7-1).

```html
<div style="padding:20px;background:linear-gradient(180deg,#fffdf6,#f6efe0);">
  <span style="display:inline-block;padding:0 10px;background:linear-gradient(180deg,rgba(210,63,47,0) 60%,rgba(210,63,47,0.28) 60%,rgba(210,63,47,0.28) 92%,rgba(210,63,47,0) 92%);"><span style="font-size:32px;line-height:1.15;font-weight:900;letter-spacing:-1px;color:transparent;text-shadow:0 0 0 #1d2740;background-color:rgba(0,0,0,0.004);">형광펜 강조 제목</span></span>
</div>
```

#### D13 — 뷰파인더와 재단선 · Viewfinder / Proof Crop Marks

Two thin `display:table` corner rails frame a poster, proof sheet, or blueprint hero without absolute positioning.

```html
<div style="padding:14px 16px;background:linear-gradient(172deg,#fbfaf6,#f1ede3);">
  <div style="display:table;width:100%;">
    <div style="display:table-cell;width:20%;vertical-align:top;"><span style="display:inline-block;width:16px;height:16px;border-top:2px solid #17161b;border-left:2px solid #17161b;font-size:0;line-height:0;">&nbsp;</span></div>
    <div style="display:table-cell;width:60%;vertical-align:top;text-align:center;font-family:'Consolas','Monaco','Courier New',monospace;font-size:10px;letter-spacing:3px;color:transparent;text-shadow:0 0 0 #6a6658;background-color:rgba(0,0,0,0.004);">PROOF · SHEET 01</div>
    <div style="display:table-cell;width:20%;vertical-align:top;text-align:right;"><span style="display:inline-block;width:16px;height:16px;border-top:2px solid #17161b;border-right:2px solid #17161b;font-size:0;line-height:0;">&nbsp;</span></div>
  </div>
</div>
```

#### D14 — 양옆에 가는 선을 둔 장 제목 · Hairline-Flanked Chapter Header

A `display:table` row places crisp gradient rules on both sides of a compact chapter label — cleaner than repeated ASCII dashes and immune to mobile line-wrap distortion.

```html
<div style="padding:18px 20px;background:linear-gradient(180deg,#0b1020,#121a36);">
  <div style="display:table;width:100%;">
    <div style="display:table-cell;vertical-align:middle;"><div style="height:1px;background:linear-gradient(90deg,rgba(242,165,65,0),#f2a541);font-size:0;line-height:0;">&nbsp;</div></div>
    <div style="display:table-cell;width:130px;vertical-align:middle;text-align:center;font-family:'Consolas','Monaco','Courier New',monospace;font-size:11px;font-weight:800;letter-spacing:3px;color:#f2a541;">CHAPTER 02</div>
    <div style="display:table-cell;vertical-align:middle;"><div style="height:1px;background:linear-gradient(90deg,#f2a541,rgba(242,165,65,0));font-size:0;line-height:0;">&nbsp;</div></div>
  </div>
</div>
```

<a id="sec-11-6"></a>
### 11-6. 배경 이미지 연출 · Background-Image Staging

Patterns for posts that use Section 6-7 backgrounds. `C` is the solid section color (`#2f3025` = `rgba(47,48,37,…)` in the examples).

**움직이는 표지**는 [11-6-5절](#sec-11-6-5)에서 방식 선택, 붙여넣기 예제, 문제 해결 순으로 확인한다.

#### 11-6-1. 아치형 표지 · Arch Hero

**Status:** verified on Arca [EV-ARCA-RADIUS-012].

`border-radius:430px 430px 0 0` gives a semicircular top at every width (use a radius of at least half the wrapper's `max-width`; the browser scales it down). Repeat it on the outer wrapper, the background block, and the overlay.

```html
<div style="max-width:860px;margin:0 auto;border-radius:430px 430px 0 0;background:linear-gradient(175deg,#34352a,#25261b);color:#ece6d8;">
  <div style="border-radius:430px 430px 0 0;background:url('{ARCA_IMG}') 50% 0% / cover no-repeat;">
    <div style="border-radius:430px 430px 0 0;padding:470px 16px 150px;text-align:center;background:linear-gradient(to top,rgba(30,31,22,0.97),rgba(30,31,22,0.75) 32%,rgba(30,31,22,0.05) 62%,rgba(30,31,22,0));">
      <div style="font-size:17px;letter-spacing:5px;color:#ece6d8;">A MAID OF ALL WORK</div>
    </div>
  </div>
</div>
```

#### 11-6-2. 겹쳐 놓은 돔형 카드 · Overlapping Dome Card

**Status:** verified on Arca [EV-ARCA-RADIUS-012].

The next section rises over the hero. Add the overlap amount to the hero's bottom padding so its text is not covered.

```html
<div style="margin-top:-110px;padding-top:50px;border-radius:50% 50% 0 0 / 110px 110px 0 0;background:linear-gradient(180deg,#3a3b2e,#2f3025);">
  <div style="padding:40px 10px 20px;color:#ece6d8;">Section content</div>
</div>
```

#### 11-6-3. 폭이 좁으면 쌓이는 두 열 · Two Columns That Stack

**Status:** viewer-pass [EV-VIEW-013].

Side by side on desktop, stacked at 360px. No side margins on the columns; widths plus spacer must fit the wrapper.

```html
<div style="text-align:center;">
  <div style="display:inline-block;width:420px;max-width:100%;vertical-align:top;margin:0 0 18px;color:#ece6d8;">Left</div><span style="display:inline-block;width:20px;">&nbsp;</span><div style="display:inline-block;width:390px;max-width:100%;vertical-align:top;margin:0 0 18px;text-align:left;color:#ece6d8;">Right</div>
</div>
```

두 inline-block을 붙여 작성해도 재편집 HTML에는 사이 공백이 생길 수 있다. 두 칸의 합계가 부모 폭에 딱 맞을 때는 이 공백 때문에 뒤 칸이 내려간다. 부록 A-8절 E의 경계 너비를 참고해 여유 폭을 두고 저장 전후를 비교한다.

이 예제는 좁은 화면에서 쌓이는 배치다. 같은 줄을 유지해야 하는 두 칸은 11-1-1절과 10-2-4절을 따른다. 2차 C5에서는 1%의 여유를 두어도 앱에서 두 줄이 됐다.

#### 11-6-4. 이음매 없는 구역 경계 · Seamless Section Edges

**Status:** viewer-pass [EV-VIEW-013].

Fade a background-image section into `C` at both ends, and give neighbouring solid sections `background:linear-gradient(C,C)`. The top fade uses pixel stops; the bottom fade is a separate strip, so no `calc()` is needed.

```html
<div style="background:url('{ARCA_IMG}') 50% 50% / cover no-repeat;">
  <div style="background:linear-gradient(180deg,#2f3025 0px,rgba(47,48,37,0.75) 70px,rgba(47,48,37,0.1) 230px,rgba(37,38,27,0.05) 50%,rgba(37,38,27,0.25));">
    <div style="padding:70px 18px 0;color:#ece6d8;">Section content</div>
    <div style="height:170px;background:linear-gradient(180deg,rgba(47,48,37,0),rgba(47,48,37,0.8) 65%,#2f3025);font-size:0;line-height:0;">&nbsp;</div>
  </div>
</div>
```

<a id="sec-11-6-5"></a>
#### 11-6-5. 움직이는 WebP 표지와 투명 장식 · Animated WebP

**재생 버튼이 표지를 가린다면** 같은 글에 올린 WebP를 `div`의 배경으로 표시한다. PC 시험에서는 재생 막대 없이 반복됐고 어두운 바탕도 비쳤다. 모바일 캡처에서도 배경에 조작부가 보이지 않았다. [시험 조건과 결과 보기](#sec-a-28)

**[증보]** 폰 브라우저에서도 배경에 넣은 WebP가 저절로 움직이는 것을 확인했다. 접기 제목(`summary`)의 배경에 넣은 경우다. 앱은 미확인이다([부록 A-36절](#sec-a-36)).

| 원하는 모습 | 적용 방법 | 게시 후 확인 |
|---|---|---|
| 움직이는 표지나 투명 장식 | **B** · 아래의 `background:url(…)` | 조작부, 반복, 투명한 부분의 색과 잘림 |
| 일반 삽화 또는 재생 조작이 보여도 되는 그림 | **A** · [11-1-5절](#sec-11-1-5)의 보이는 `<img>` | 재생 버튼이 글자나 얼굴을 가리는지 |
| 접었다 펼치는 삽화 | **C** · [11-1-2절](#sec-11-1-2)의 `details` 본문에 `<img>` | 펼친 직후와 다시 열었을 때 각각 확인. 재생 막대가 나타날 수 있음 |

**정사각형 표지 적용 순서**

1. 글을 수정 중이면 현재 HTML을 먼저 보관한다. 이미 올린 표지는 그대로 사용한다. 새 그림은 **그 글의 일반 편집 모드**에 한 번 올린다.
2. HTML 모드에서 표지의 `<img>`를 찾는다. `src` 따옴표 안의 **주소 전체**를 복사한다. `//`로 시작하는 부분과 `?expires=…&key=…`를 포함한다. `data-originalurl`은 별도 속성이다.
3. 아래 예제의 첫 세 줄을 원래 표지가 있던 칸에 넣는다. `{WEBP_SRC}`에 방금 복사한 값을 넣는다. 정사각형은 안쪽 `div`의 `padding:100% 0 0`과 `&nbsp;`로 높이를 확보한다.
4. **마지막 줄의 `<img …>` 부분만** 그 글에서 복사한 표지 태그로 교체하고 그 태그의 `style`을 `width: 0px; height: 0px;`로 바꾼다. `src`와 편집기가 만든 나머지 속성은 유지한다. 이 줄의 바깥 `div`까지 표지와 같은 칸에 넣어야 옆에 새 열이 생기지 않는다.
5. 배경과 보관용 `img`의 `src`가 일치하고, 표지가 한 번만 보이고, 예제의 중괄호가 모두 교체됐는지 확인한다. 저장한 글을 다시 열어 [게시 화면 점검](#sec-12-4-1)을 진행한다.

**복사용 구조** · `pattern-derived` [AR75-01 B]. 시험의 비교용 A·C와 바깥 테두리를 덜어내고 보관용 원본을 표지 바로 아래에 배치했다. 첫 세 줄은 표지를 표시하고 마지막 줄은 업로드한 원본을 보관한다.

```html
<div style="background:url('{WEBP_SRC}') 50% 50% / cover no-repeat;">
  <div style="padding:100% 0 0;font-size:0;line-height:0;">&nbsp;</div>
</div>
<div style="font-size:0;line-height:0;"><img style="width: 0px; height: 0px;" src="{WEBP_SRC}" data-originalurl="{ORIGINAL_URL}" class="fr-fic fr-dii"></div>
```

**비율과 대체 문구** · `cover`는 칸과 원본의 비율이 다르면 가장자리를 자를 수 있다. 가로형은 `세로 ÷ 가로 × 100`으로 상단 여백의 백분율을 계산한다. 예를 들어 16∶9는 `56.25%`다. 정사각형 외 비율은 응용이므로 게시 후 확인한다. 그림이 멈추거나 표시되지 않아도 제목과 필수 정보가 읽히도록 본문에도 적는다.

**문제가 생겼을 때**

| 증상 | 먼저 확인할 것 |
|---|---|
| 재생 버튼이나 두 번째 그림이 보임 | 보이는 표지 `img`가 따로 남았는지, 보관용 태그에 0px 두 값이 남았는지 확인한다. 편집기가 바꾼 부분은 [12-4-1절](#sec-12-4-1) 순서로 찾는다. |
| 표지가 비거나 높이가 사라짐 | 안쪽 여백과 `&nbsp;`를 확인한다. 같은 글의 현재 `src`와 배경 주소가 달라졌다면 새 주소 전체를 다시 옮긴다. 만료 후 자동 갱신은 미확인이다. |
| 다크 모드에서 흰 네모가 생김 | 원본에 투명한 부분이 있는지 확인한 뒤 재생 전과 재생 중을 비교한다. A·C에서 보였다면 같은 파일을 B로 시험한다. |
| 접기를 열어도 멈춰 있음 | 펼침과 재생은 따로 확인한다. C에서 재생 버튼을 눌러 보고, 닫았다가 다시 열어 움직임을 확인한다. 접기 안의 배경 방식은 별도 시험이 필요하다. |

이 방식은 파일 자체의 움직임을 이용한다. CSS `animation`이나 스크립트가 필요하지 않다. 독자가 반드시 일시 정지해야 하는 콘텐츠에는 배경 방식을 피한다. 다른 형식이나 외부 주소까지 같은 결과를 보장하지 않는다.

---

<a id="sec-11-7"></a>
### 11-7. 이미지 없는 디자인 6종

**상태** · experimental. 부록 A-8절에서 재편집 HTML을 확인했다. 아래는 실험한 조합을 다시 만드는 방법이다. 사이트의 모든 테마에서 보이는 결과까지 보장하지 않는다.

| 용도 | 구성 방법 | 주의점 |
|---|---|---|
| A 노을 표지 | 둥근 아치에 하늘색 그라데이션을 깐다. 아래쪽 양옆에 타원 두 개, 가운데에 원 하나를 방사형 배경으로 그려 섬과 해를 만든다. 그 아래에 비스듬한 반복 선과 수평 반사광을 겹친다 | 겹치는 섬을 앞쪽 배경에 둔다. 제목은 배경과 분리된 텍스트로 남긴다 |
| B 승차권 | 상단 사선 띠와 점선 절취선 사이에 출발·도착지를 표 셀처럼 배치한다. 두께가 다른 수직 반복 선으로 아래쪽에 막대 무늬를 넣는다 | 무늬는 장식이다. 좌석 번호를 글자로도 표기한다 |
| C 관측 패널 | 방사형 발광점, 반복 동심원, 가로·세로 격자를 차례대로 겹친다. 배경 크기는 `auto,auto,19px 19px,19px 19px`로 나눈다 | 수치는 별도 텍스트로 둔다. 분절 게이지 속 빈 칸에는 `&nbsp;`를 넣는다 |
| D 줄노트 | 본문 행간과 가로 줄 반복 주기를 모두 32px로 맞춘다. 세로 여백선을 겹치고 문구 하단에는 중간부터 색이 채워지는 그라데이션을 쓴다 | 글자 크기가 달라지면 줄 간격도 함께 점검한다 |
| E 음반 | 정사각형에 `border-radius:50%`와 동심원 무늬를 적용하고 제목 영역을 옆에 놓는다 | 폭 174px와 224px의 두 칸 사이에 생기는 공백까지 고려한다. 아래 부록 A-8절 참고 |
| F 대화와 접기 | 말풍선은 `width:fit-content;max-width:80%`를 사용하고 좌우 아래 모서리 한쪽만 작게 만든다. 보관증은 별도 details에 둔다 | 접기 표시를 없앨 때는 summary에 조작 안내를 남긴다. 제목과 안내가 겹치지 않는지 확인한다 |

**픽셀 그림 검수** [AR73-06 C] · 그림 한 장의 가로 칸 수에 세로 칸 수를 곱해 예상 그림자 수를 계산한다. 네 모서리에 다른 색으로 표식을 두고, 그림의 마지막 줄과 글 끝의 표식까지 함께 본다. 앱 화면의 댓글 버튼이 가리면 스크롤해 다시 확인한다. 부록 A-24절의 2,048개는 특정 그림 한 장에서 관찰한 값이다.

---

<a id="sec-11-8"></a>
### 11-8. 눌러서 여는 디자인

**적용 범위** · 부록 A-9절의 재편집 HTML과 로컬 Edge에서 확인한 사례다. 실제 사이트에서의 조작과 테마는 미확인이다.

| 목적 | 만드는 방법 | 주의점 |
|---|---|---|
| A 펼쳐지는 달 | `summary` 배경의 달 중심을 `50% 100%`, `details` 뒤 형제 블록의 달 중심을 `50% 0%`에 둔다. 같은 반지름으로 맞추면 열 때 두 반원 사이로 편지가 나온다 | 두 블록 사이에 불필요한 여백을 넣지 않는다. 위쪽에 열기·닫기 안내를 쓴다 |
| B 봉투 안의 추신 | 바깥 `details`의 본문 안에 두 번째 `details`를 둔다. 봉투와 추신의 `summary`를 따로 둔다 | 안쪽 접기를 바깥 `summary` 안에 넣지 않는다 |
| C 독립 우표 | 부모는 `display:inline-flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:12px;width:100%;box-sizing:border-box`를 사용했다. 각 우표는 `details`로 만들고 `flex:0 1 124px;min-width:0;max-width:100%`로 줄을 바꿨다 | 한 우표를 열어도 나머지는 각각 조작할 수 있다. 하나씩만 열리는 구조로 설명하지 않는다 |
| D 즉석사진 | 카메라 본체를 `summary`로 만들고 그 뒤에 사진을 둔다. 이 사례에서는 사진을 나타내는 `div`의 `margin:-17px auto 6px`로 윗부분이 인출구와 겹친다 | 접을 수 있도록 렌즈와 안내를 항상 보이게 둔다 |
| E 전보 원문 | 열리는 영역에 짧은 `pre`를 놓는다. 들여쓰기 원문과 설명 문장을 분리한다 | 공백 보존은 관찰됐다. 여러 줄 선택은 별도 `span` 예제인 11-1-8절을 따른다 |

**F 문서 내부 이동** · 이번 사례에서 두 `href`는 남았지만 각 목적지의 `id`는 사라졌다. 긴 게시글은 같은 글 안에서 이동하는 링크에 의존하지 말고 제목과 접기만으로도 찾을 수 있게 구성한다.

---

<a id="sec-11-9"></a>
### 11-9. 여러 줄을 감싸는 형광펜과 표 병합

**줄마다 양쪽 끝을 둥글게** · 본문 중간의 인용구나 공지 한 문장을 인라인 `span`으로 감싼다. `box-decoration-break:clone`은 줄마다 배경·테두리·안쪽 여백을 반복한다. `slice`는 문장 전체의 양 끝에만 둥근 모서리가 생긴다. 장식이 겹치지 않게 줄 높이를 넉넉히 둔다.

```html
<div style="width:12em;max-width:100%;margin:auto;line-height:2.25;font-size:16px;"><span style="box-decoration-break:clone;padding:3px 9px;border:1px solid #9c563e;border-radius:14px;background:linear-gradient(#f0be7a,#f0be7a);color:transparent;text-shadow:0 0 0 #583221;background-color:rgba(0,0,0,0.004);">둘째 노트에는 이른 새벽에 펼쳐지는 날개의 색을 적었다.</span></div>
```

**표의 묶음 제목** · 두 행에 같은 시각을 표시할 때 첫 행에 `<th rowspan="2">밤 9시</th>`를 넣고 다음 행에서는 해당 칸을 생략한다. 합계 행의 첫 두 칸은 `<th colspan="2">관찰 합계</th>` 하나로 합친다. v7.0 6차에서 두 병합이 남았다. `caption`의 글자만 표 앞으로 나왔으므로 제목 위치가 중요하면 표 위에 직접 적는다.

**적용 범위** · 원래 장식과 표 병합은 재편집 HTML과 로컬 Edge에서 확인했다(부록 A-11절). 위의 v7.2 글자색 적용 예제는 응용형이며, 장식과 3차 A4를 함께 쓴 게시 화면은 미확인이다.

---

<a id="sec-11-10"></a>
### 11-10. 접기로 바꾸는 좌표·색 필터·투명 지도

**활용 범위** · v7.0 7차 재편집 HTML에서 아래 조합이 유지됐다. 오프라인 Edge에서 동작을 확인했다. 실제 게시 화면에서는 테마, 기본 여백, 글자 확대에 따른 차이를 확인한다. 검증 기록은 부록 A-12절에 있다.

#### B. 여덟 칸 좌표 선택기

선택한 옵션의 합을 그림으로 알려줄 때 쓴다. 예를 들어 +1과 +4를 열면 화살표가 5번을 가리킨다. 숫자나 입력값을 저장하는 기능은 없다.

1. 바깥에 `min-height:316px`를 확보하고, 안쪽을 `display:inline-flex;align-items:stretch;gap:0;width:100%`로 나눠 스위치·화살표·눈금 세 칸을 만든다.
2. 왼쪽에 독립적인 `details` 세 개를 쌓는다. 손잡이는 각각 높이 36px, 접기 본문은 순서대로 26·52·104px다. 맨 아래에 높이 26px짜리 합계 칸을 둔다.
3. 가운데는 `display:inline-flex;flex-direction:column;flex:0 0 32px`로 두고, 높이 26px짜리 화살표에 `margin-top:auto`를 줘 아래로 붙인다.
4. 오른쪽 눈금 칸 자체에는 `height:0`을 준다. 안쪽에 손잡이 세 개 높이인 108px를 비우고 26px씩 여덟 줄을 둔다. 이 칸이 부모 높이를 결정하면 화살표가 최하단에 고정된다. 테두리가 있는 줄에는 `box-sizing:border-box`를 적용한다.

#### E. 한 줄 해독 필터

`details`의 본문을 `height:66px;margin-bottom:-66px;background:linear-gradient(#f59c89,#f59c89);font-size:0;`인 색판으로 만들고 안에 `&nbsp;`를 둔다. 접기 바로 다음에 높이와 행간이 66px인 `inline-flex` 글자 줄을 둔다. 각 글자에 `flex:1 1 0px;min-width:0`을 적용하고, 남길 글자와 배경에 섞일 글자에 각각 `#172449`와 `#f59c89`를 쓴다. 글자색은 다른 테마에서 재확인한다. 모든 글자가 원문에 있으므로 공개 가능한 퍼즐에만 쓴다.

#### F. 독립적으로 켜는 지도 필름

손잡이 세 개와 지도가 차례대로 놓인다. 각 `summary`에 `display:block;list-style:none;height:40px;line-height:40px;box-sizing:border-box`를 준다. 각 접기 본문은 투명한 부분이 있는 그라데이션으로 그린다. 아래 값은 **필름을 그리는 div**에 적용한다.

| 필름 | height | margin-top | margin-bottom |
|---|---:|---:|---:|
| 궤도 | 182px | 80px | -262px |
| 별빛 | 182px | 40px | -222px |
| 십자선 | 182px | 0 | -182px |

마지막 접기 뒤에 높이 182px의 지도 자리를 별도로 둔다. 위 여백은 뒤에 남은 손잡이의 높이 합이고 아래 여백은 필름 높이와 위 여백을 더한 값의 음수다. 이렇게 하면 각 필름이 같은 자리에 그려지고 다른 버튼이 밀리지 않는다. 필름의 불투명한 배경이 아래 그림을 가리지 않게 한다.

---

<a id="sec-11-11"></a>
### 11-11. 선택 조합에 따라 결과를 바꾸는 장치

**어떤 방식을 쓸까?** 지도를 움직일 때는 B, 기준을 넘었는지만 보여 줄 때는 E, 결과 문구까지 바꿀 때는 C·F·P를 쓴다. 그림 전환에는 I가 적합하다. 아래 치수는 v7.0 8차 재편집본과 로컬 Edge에서 확인했다. 게시 화면·앱·테마별 결과는 부록 A-13절의 범위를 따른다.

#### B. 두 축을 따로 움직이는 항해판

216×224px 판에 36px 격자를 그린다. 위에 높이 40px인 세로 손잡이 두 개를 쌓고 그 아래에 가로 손잡이 두 개와 표식을 한 줄에 둔다.

- Y1·Y2의 접기 본문 높이는 36·72px다. 아래 행이 그만큼 내려간다.
- X1·X2는 `flex:0 0 auto`로 두고 손잡이 폭을 각각 36px로 고정한다. 접기 본문은 높이 0, 폭 72·108px다. 열면 각 칸이 원래보다 36·72px 넓어진다.
- 표식의 크기는 36×36px다. 모두 닫았을 때 중심은 판 왼쪽 위 기준 (90, 98)이다. X2와 Y1만 열면 (162, 134)가 되어 붉은 표적과 맞는다.

#### E. 세 표부터 둘째 줄로 내려가는 승인 표시

`display:inline-flex;flex-wrap:wrap;gap:0;width:212px;max-width:100%;height:88px` 안에 독립 접기 다섯 개와 마지막 표시를 넣는다. 각 접기는 `flex:0 0 auto`다. 손잡이의 최소 폭은 28px, 열린 본문의 폭은 42px다. 마지막 표시는 `flex:0 0 44px`로 둔다.

두 표를 선택하면 5×28 + 2×14 + 44 = 212px로 첫 줄에 꼭 맞는다. 세 표부터 승인 칸만 내려간다. 다섯 표를 모두 열어도 표 자체의 합은 210px다. 이 예시는 한 독자의 화면에서 선택한 수를 보여 준다. 여러 독자의 응답을 수집하거나 합산하지 않는다.

**치수를 바꿀 때** · 손잡이 글자가 길어지거나 본문 가용 폭이 212px보다 작아지면 기준이 달라진다. 경계 바로 전과 후, 모두 선택한 상태를 다시 확인한다.

#### C·F·P. 고정된 창에 결과 한 줄 표시하기

11-10절의 화살표 대신 결과 행을 세로로 배치한다. 왼쪽 접기들이 열리며 늘어나는 길이만큼 오른쪽 결과 열을 아래로 이동시킨다. 그 위에 한 줄만 투명한 그라데이션을 겹친다. 덮개는 결과 열에만 놓아 손잡이를 가리지 않는다.

| 용도 | 선택 시 추가되는 높이 | 투명한 구간과 표시 내용 |
|---|---|---|
| C 논리 표시 | 24·48px | 위에서 80–104px에 OR·XOR·AND가 한 줄로 보인다. 두 입력이 모두 켜지면 ●○●다 |
| F 조합 금고 | 16·32·64·128px | 320–336px에 OPEN이 오면 성공이다. 02와 08을 함께 열었을 때만 맞는다 |
| P 잔여석 | 36·54·72·90px | 252–270px에 결과가 보인다. 2·3·4·5명 선택에 대응한다. 한 사람당 이동량은 18px다 |

P는 0명부터 14명까지의 결과를 역순으로 인쇄한다. 실제 선택을 더해 문구를 생성하는 과정 없이, 이동 거리로 해당 행을 드러낸다. 3명과 5명을 선택하면 ‘정원 도달’, 2명과 3명과 4명을 선택하면 ‘1명 초과’가 보인다. 가려진 결과도 원문에 들어 있으므로 공개 퍼즐이나 설명용으로 쓴다.

#### I. 네 그림을 섞어 찍는 슬라이드

한 그림을 가로줄로 나누고 같은 높이의 줄을 닻·물고기·하트·별 순으로 섞는다. 각 줄은 두께 3px이고 같은 그림의 다음 줄까지 12px다. v7.0 8차에서는 작은 사각형의 여러 `box-shadow`로 픽셀을 찍었다.

가림판에 `background-image:repeating-linear-gradient(transparent 0 3px,#082930 3px 12px)`를 준다. 두 접기가 판을 각각 3px와 6px씩 민다. 모두 닫으면 닻, 첫째만 열면 물고기, 둘째만 열면 하트, 둘 다 열면 별이 보인다. 선이 섞이면 배율과 가림판 시작점부터 확인한다.

---

<a id="sec-11-12"></a>
### 11-12. 인물 카드부터 복사용 노트까지 한 글에 담기

**응용 예제 · pattern-derived** · AR70-09의 구성에 v7.1의 문단 선택 방식을 적용했다. 이전 통합 시험의 범위는 부록 A-14절, 선택 클래스의 근거는 부록 A-15절에서 확인한다.

#### 11-12-1. 세 장의 인물 카드와 노트

결말을 읽지 않아도 인물과 사용법을 알 수 있게 한다. 접기 제목에 동작과 인물명을 넣고 복사 대상은 별도 문단에 둔다. 제목이 테마색을 물려받도록 바깥에는 고정된 글자색과 종이색을 두지 않는다. 펼친 본문에만 고정 바탕과 3차 A4를 적용한다.

```html
<div style="max-width:680px;margin:12px auto;font-size:16px;line-height:1.65;word-break:keep-all;">
  <div style="padding:18px 16px;border-radius:14px;background:linear-gradient(120deg,#20243b,#38476a);color:#fff5e0;">
    <div style="font-size:13px;letter-spacing:2px;color:#DDAACC;">비연역　·　분실물 인계장</div>
    <div style="font-size:22px;font-weight:700;">막차에 남은 우산</div>
    <div style="margin-top:6px;">인물 이름을 눌러 마지막 목격담을 읽으세요.</div>
  </div>
  <div style="display:inline-flex;flex-wrap:wrap;align-items:stretch;gap:10px;width:100%;box-sizing:border-box;vertical-align:top;margin:10px 0;">
    <details style="flex:1 1 174px;min-width:0;border-radius:10px;">
      <summary style="display:block;list-style:none;padding:12px;border-top:4px solid #8888CC;font-weight:700;background:rgba(128,128,128,0.10);">＋ 역무원</summary>
      <div style="padding:10px 12px 14px;background:linear-gradient(#f2f0fc,#f2f0fc);color:transparent;text-shadow:0 0 0 #20243b;background-color:rgba(0,0,0,0.004);">손잡이에 내일 날짜가 적혀 있었어요.</div>
    </details>
    <details style="flex:1 1 174px;min-width:0;border-radius:10px;">
      <summary style="display:block;list-style:none;padding:12px;border-top:4px solid #DDAACC;font-weight:700;background:rgba(128,128,128,0.10);">＋ 손님</summary>
      <div style="padding:10px 12px 14px;background:linear-gradient(#fff2f8,#fff2f8);color:transparent;text-shadow:0 0 0 #20243b;background-color:rgba(0,0,0,0.004);">제가 맡긴 건 갈색 장갑 한 켤레예요.</div>
    </details>
    <details style="flex:1 1 174px;min-width:0;border-radius:10px;">
      <summary style="display:block;list-style:none;padding:12px;border-top:4px solid #CCAA88;font-weight:700;background:rgba(128,128,128,0.10);">＋ 차장</summary>
      <div style="padding:10px 12px 14px;background:linear-gradient(#fff5e5,#fff5e5);color:transparent;text-shadow:0 0 0 #20243b;background-color:rgba(0,0,0,0.004);">남빛 우산은 막차 맨 뒤 칸에 있었죠.</div>
    </details>
  </div>
  <details style="padding:12px 14px;border:1px solid #8888CC;border-radius:10px;">
    <summary style="font-weight:700;">역무원 노트 열기</summary>
    <div style="margin:8px 0;font-size:14px;">PC는 클릭 후 Ctrl+C, 휴대폰은 길게 눌러 선택한 뒤 복사하세요.</div>
    <span class="user-select-all" style="display:block;border-left:4px solid #BB6688;padding:4px 12px;line-height:1.8;">당신은 비연역의 신입 역무원이다. 막차가 떠난 뒤 남빛 우산 하나가 도착했다. 꼬리표에 적힌 내일 날짜를 보고 손님에게 첫 질문을 건넨다.</span>
  </details>
</div>
```

**폭을 바꾸는 법** · 위 예제의 카드 기준 폭은 174px, 사이 간격은 10px다. 카드 바깥에 별도 여백·테두리가 없을 때 두 장은 358px, 세 장은 542px의 **부모 안쪽 폭**이 필요하다. 계산은 `174 × 장수 + 10 × (장수 − 1)`이다. 화면 폭에서 게시글 여백과 부모 패딩을 먼저 뺀다. 마지막 한 장은 남은 공간을 채운다. 이 계산을 원본 전체 글의 화면 전환점으로 쓰지 않는다.

**문단을 바꾸는 법** · 마지막 `span`의 본문만 교체한다. 개행이 필요하면 11-1-8절처럼 `<br>`를 넣고 평문을 확인한다. 선택 클래스가 작동하지 않는 환경은 직접 드래그한다. 위 카드의 ＋ 기호는 열어도 그대로다. 기본 삼각형이 필요하면 11-1-2절처럼 제목을 고정 바탕과 투명 글자 영역 밖에 두고 기본 표시를 유지한다.

#### 11-12-2. 단서를 다음 장치로 넘기는 순서

장치마다 **조작 → 눈으로 확인할 결과 → 다음 행동**을 짧게 적는다. 각 접기는 독립적이다. 독자가 결과를 읽어 다음 장치의 손잡이를 직접 설정한다.

| 단계 | 조합하는 방법 | 어긋날 때 먼저 볼 곳 |
|---|---|---|
| A·B 도입과 증언 | 그림은 장식으로 두고, 독립 접기 카드에 증언을 한 개씩 배치 | 한 장만 열었을 때 이웃 카드 제목도 누를 수 있는지 확인 |
| C 물건 대조 | 시간표는 셀 병합으로 구성하고, 색 필터 아래에 문자가 있는 꼬리표 배치 | 색을 구분하지 않아도 읽을 수 있는 좌표를 별도 접기에 기재 |
| D 선반 | 두 축에 한 칸과 두 칸을 움직이는 접기를 각각 둔다. 한 칸은 36px | 세로축 손잡이는 `display:inline-block;vertical-align:top;width:100%;list-style:none`으로 두고 가림판이 덮는지 확인 |
| E 필름 | 두 셔터가 가림판을 3px, 6px 이동시킨다. 네 그림은 11-11절 방식으로 교차 배치 | 선이 섞이면 문자로 된 단서표도 제공 |
| F 보관증 | 1·2·4·8을 선택해 20px 높이의 창으로 한 행을 읽는다. 해당 번호의 접기는 독자가 연다 | 결과가 겹치면 고정 행 높이를 점검하고 수동 판독표로 연결 |
| G·H 역할 노트와 끝인사 | 역할별로 문단 하나씩 두고, 안내와 후일담은 모두 문단 밖에 배치 | 선택한 텍스트의 양 끝과 실제 붙여넣은 내용을 대조 |

**설계 원칙** · 카드 행은 유동 폭으로 두고, 픽셀 정렬이 중요한 선반·필름은 고정 크기로 묶는다. 바깥 폭이 부족하면 장치를 생략해도 읽히는 대체 경로를 제공한다. 가려진 결말은 원문과 선택 범위에 남을 수 있다. 비밀 정보, 접근 제어, 실제 예약이나 채점에는 사용하지 않는다.

#### 11-12-3. 장치 없이도 읽히는 대조표

아래 접기는 퍼즐 밖에 둔다. 좌표와 문구를 바꾸면 정답과 오답 경로를 함께 수정한다.

```html
<details style="margin:12px 0;padding:12px 14px;border:1px solid #CCAA88;border-radius:10px;line-height:1.75;">
  <summary style="font-weight:700;">그림이 겹칠 때 펼쳐 보기 · 결말 포함</summary>
  <div style="margin-top:10px;border-left:4px solid #8888CC;padding-left:12px;">X3·Y2 → 선반 B → 왼쪽 셔터만 열기 → 1·2·8 → 11번 막차표 · 남빛 우산</div>
  <div style="margin-top:10px;border-left:4px solid #BB6688;padding-left:12px;">X2·Y3 → 선반 A → 두 셔터 모두 닫기 → 1·2·4 → 07번 첫차표 · 갈색 장갑</div>
</details>
```

---

<a id="sec-11-13"></a>
### 11-13. 복사할 문단을 조립하는 방법

**선택 기준** · 고정 노트는 11-1-8절, 독자가 옵션을 조합하는 글은 아래 예제, 창 너비에 따라 문구를 하나만 보여 줄 때는 10-2-3절을 쓴다. 이 절의 코드는 실험 사례를 줄인 응용 예제(`pattern-derived`)다. 선택 범위를 감싸는 `span` 안의 접기 구조는 실제 편집기에서 시험한 형태다. 이 조합은 표준 HTML의 콘텐츠 모델에 맞지 않으며 편집기가 구조를 바꿀 수 있으므로 저장 후 부모·자식 관계를 확인한다.

`details`가 선택 영역 안에 들어가면 제목까지 투명 글자색을 물려받지 않도록 전체를 테마색으로 두는 편이 안전하다. 3차 D4는 선택 영역이 접기 **안쪽**에 있는 별도 구조다.

#### 11-13-1. 독립된 옵션을 한 번에 선택하기

복사할 고정 문장을 처음과 끝에 둔다. `details`는 서로 이웃하게 배치하고 제목의 텍스트만 선택에서 제외한다. 선택을 시작할 첫 문장은 접기 제목과 떨어뜨린다. 아래 예제는 주변 글자색을 상속한다.

```html
<div style="margin:12px 0;line-height:1.7;">
  <div style="margin-bottom:8px;">원하는 항목을 펼치고 굵은 첫 문장을 한 번 클릭한 뒤 Ctrl+C를 누르세요.</div>
  <span class="user-select-all" style="display:block;padding:12px;border:1px solid #8888CC;border-radius:12px;">
    <span style="display:block;font-weight:700;">당신은 해안 도서관의 야간 사서다.</span>
    <details style="margin:8px 0;">
      <summary style="padding:6px;border-left:3px solid #BB6688;"><span class="user-select-none">말투</span></summary>
      <div style="padding:6px;">처음 온 손님에게는 짧은 존댓말을 쓴다.</div>
    </details>
    <details style="margin:8px 0;">
      <summary style="padding:6px;border-left:3px solid #CCAA88;"><span class="user-select-none">단서</span></summary>
      <div style="padding:6px;">편지에는 &lt;달&gt;과 A &amp; B가 적혀 있다.</div>
    </details>
    <span style="display:block;">대답을 기다린다.</span>
  </span>
</div>
```

**‘단서’만 열었을 때 기대하는 평문**

```text
당신은 해안 도서관의 야간 사서다.
편지에는 <달>과 A & B가 적혀 있다.
대답을 기다린다.
```

| 상태 | 포함할 내용 | 빠져야 할 내용 |
|---|---|---|
| 모두 닫음 | 첫 문장과 끝 문장 | 두 제목, 두 옵션 본문 |
| 하나만 열기 | 첫 문장, 열린 본문, 끝 문장 | 안내와 제목, 접힌 본문 |
| 모두 열기 | 앞뒤 문장과 두 본문을 문서 순서대로 | 안내, 제목, 장식 문자 |
| 다시 닫기 | 현재 열린 본문만 유지 | 직전에 복사한 다른 본문 |

여러 문단은 클릭한 순서와 관계없이 원문 순서로 구성한다. 다시 복사할 때는 먼저 바깥 안내 문장을 눌러 기존 선택을 해제한다. 줄바꿈이 중요한 경우 서식 없는 편집기에서 개행 수까지 확인한다. 장식용 `&nbsp;`가 빈 줄로 붙으면 도형을 선택 영역 밖으로 옮기거나 배경으로 그린다.

#### 11-13-2. 중첩 접기와 복사 경계

**실험적** · 서랍 안에 봉투, 봉투 안에 날개를 넣은 3단 예제에서 화면의 선택 표시와 붙여넣은 내용이 달랐던 환경이 있다. 부록 A-18절 C를 참고한다.

- 처음에 서랍만 열어 복사한다. 세 단계를 모두 연 뒤 다시 복사한다. 날개를 열어 둔 채 봉투만 닫아 세 번째 결과를 확인한다.
- 첫 번째와 세 번째 평문에 안쪽 단서가 없어야 한다. 재현되지 않으면 11-13-1절처럼 같은 깊이의 형제 항목으로 나누거나 완성된 문구마다 별도 선택 영역을 둔다.
- 숨긴 문장도 소스에 남는다. 접기·흐림·표시 분기는 공개해도 되는 내용에만 사용한다.

#### 11-13-3. 화면 순서와 복사 순서

음수 여백으로 이름을 교차 배치한 실험에서 화면의 주어와 복사된 주어가 달랐다. `flex`의 순서 변경으로 만든 로컬 초안에서는 조각 사이에 개행도 생겼다. 실제 복사용 안내·주소·설치 명령·약관은 화면과 소스의 읽기 순서를 일치시킨다. 반전을 쓰는 공개 퍼즐에는 비교 목적을 먼저 밝히고 원문을 함께 제공한다.

---

<a id="sec-11-14"></a>
### 11-14. 좌표, 스크롤과 움직임

이 절의 예제는 `pattern-derived`다. 사이트에 정의된 클래스가 필요하다. 단독 HTML 파일에서 열면 해당 스타일이 없어 다르게 보일 수 있다. 편집기가 클래스를 제거해도 안내문과 핵심 내용이 읽히도록 구성한다.

#### 11-14-1. 그림의 기준점 고정

`position-relative`로 기준 상자를 만들고 `position-absolute`에 모서리 클래스를 붙인다. 가운데는 `start-50 translate-middle-x`, 위에서 14px 내려오는 점은 `top-0`과 `margin-top:14px`로 맞춘다. 아래에서 띄울 때는 `bottom-0`과 `margin-bottom`을 쓴다. 3차의 직접 좌표 삭제와 4차의 표시 개선은 부록 A-17–A-18절에 기록했다.

```html
<span class="position-relative overflow-hidden" style="display:block;height:112px;background:linear-gradient(#123442,#287076);border-radius:12px;">
  <span class="position-absolute top-0 start-50 translate-middle-x pe-none" style="display:block;width:40px;height:40px;margin-top:14px;background:linear-gradient(#fff6cd,#ffbd85);border-radius:50%;font-size:0;line-height:0;">&nbsp;</span>
  <span class="position-absolute bottom-0 start-50 translate-middle-x" style="margin-bottom:12px;color:#fff;font-size:15px;">달빛 관측소</span>
</span>
```

**점이나 날개가 가느다란 선으로 보일 때** · 관찰한 사이트 CSS에는 `.body .board-article .article-body *`에 `max-width:100%`가 있었다. 자식의 너비 기준이 되는 상자를 `width:0`으로 만들면 그 안의 그림이 줄어들 수 있다. 부모에 자식을 수용할 너비와 높이를 주고 중심을 맞추거나, 기준 상자 바로 아래에 도형을 놓는다. 4차 E·F의 공통 원인 후보이며 이 변경으로 복구되는지는 추가 확인이 필요하다.

#### 11-14-2. 아래 장면이 앞 장면을 덮는 창

고정 높이의 스크롤 창과 같은 높이의 판을 나란한 형제 요소로 둔다. 각 판에 불투명한 배경을 주고 아래에서 올라오는 다음 판이 앞 장면을 덮게 한다. 문장이 길어지면 글자 확대 상태에서 잘리지 않도록 판 높이를 조정한다.

```html
<span class="overflow-y-auto position-relative" style="display:block;height:132px;border:1px solid #8888CC;border-radius:10px;">
  <span class="position-sticky top-0" style="display:block;box-sizing:border-box;height:132px;padding:20px;background:linear-gradient(#13263e,#2c5268);color:#fff;">01 · 씨앗<br>이 안에서 아래로 스크롤하세요.</span>
  <span class="position-sticky top-0" style="display:block;box-sizing:border-box;height:132px;padding:20px;background:linear-gradient(#163d44,#235a4f);color:#fff;">02 · 새싹<br>잎이 두 장 돋았습니다.</span>
  <span class="position-sticky top-0" style="display:block;box-sizing:border-box;height:132px;padding:20px;background:linear-gradient(#412d4a,#713852);color:#fff;">03 · 개화<br>위로 스크롤하면 되돌아갑니다.</span>
</span>
```

- **고정 제목**은 짧은 `sticky-top` 한 줄과 긴 일반 내용을 조합한다. 독립 스크롤 두 칸은 각각 충분한 폭과 높이를 준다.
- **배경 교대**는 고정 문장과 이동하는 색면을 겹친다. 색만으로 의미를 구별하지 않도록 밖에 요약을 둔다.
- **줄무늬 영사기**는 네 그림을 4px씩 어긋나게 하고 16px마다 4px만 보이는 가림판을 움직였다. 스크롤량이 주기와 맞으면 정지해 보일 수 있다. 확대율과 정렬도 확인한다.
- **겹침 필름**은 `details`로 두 번째 그림을 열고 음수 여백으로 포개는 방식이다. 위치가 핵심이면 글로도 해답을 제공한다. 11-10절·11-11절 참고.

#### 11-14-3. 펼쳐서 확인하는 단일 움직임

```html
<details style="margin:12px 0;">
  <summary style="padding:10px;">관측 신호 보기 · 접으면 숨김</summary>
  <div style="padding:12px;line-height:2;">
    <span class="spinner-border" style="color:#8888CC;width:22px;height:22px;">&nbsp;</span> 회전
    <span class="spinner-grow" style="color:#BB6688;width:18px;height:18px;">&nbsp;</span> 맥동
  </div>
</details>
```

**표시 원칙** · 움직임에 민감한 독자가 열지 않아도 되도록 접기 안에 둔다. 회전 요소에 가운데 정렬용 변환을 함께 쓰면 서로 영향을 줄 수 있다. 중심 정렬은 바깥 상자, 회전은 안쪽 요소에 맡긴다. 여러 움직임을 겹치는 4차 E는 배포용 기본 패턴에서 제외한다.

#### 11-14-4. 마우스 효과와 대체 경로

```html
<div style="line-height:1.8;">
  <span class="user-recent">마우스를 올려 확인하기 · <span class="emoticon blur">푸른 봉투</span></span>
  <details><summary>글자로 단서 확인하기</summary><div>푸른 봉투</div></details>
</div>
```

흐림 효과는 포인터가 없는 환경에서 해제되지 않을 수 있다. 원문에 노출돼도 되는 내용에 한해 사용한다. 링크나 복사 기능은 아이콘만으로 표현하지 않는다.

<a id="sec-11-15"></a>
### 11-15. 누르면 바뀌는 화면 · 뒤집힌 접기와 겹침 레이어 **[증보]**

**적용 범위** · 아래 선언은 실제 게시글의 저장된 HTML에서 읽었고([부록 A-33절](#sec-a-33)), 같은 구조로 만든 글이 게시 후 동작했다([부록 A-35절](#sec-a-35)). 복사용 예제는 그 구조를 줄인 것이며 로컬 Chromium에서 다시 확인했다. 앱·다크 테마별 표시는 따로 확인한다.

스크립트 없이 누름에 반응하는 요소는 `details`뿐이다. 이 절의 방법은 모두 그 반응 하나를 다른 모습으로 보이게 만든다. 11-8절·11-10절·11-11절이 "열면 무엇이 늘어나는가"를 이용한다면, 여기서는 **보이던 것을 없애고, 같은 자리의 화면을 바꾸고, 누르는 순간 그림을 재생**한다.

| 만들려는 것 | 방법 |
|---|---|
| 처음엔 켜져 있다가 누르면 꺼지는 스위치, 누르면 사라지는 칸 | [11-15-1절](#sec-11-15-1) 뒤집힌 접기 |
| 버튼을 누를 때마다 화면이 다음 단계로 바뀜 | [11-15-2절](#sec-11-15-2) 겹침 레이어 |
| 누르는 순간 한 번만 재생되는 움직임 | [11-15-3절](#sec-11-15-3) 한 번 재생 WebP |
| 그림 위의 특정 자리를 누르게 하기 | [11-15-4절](#sec-11-15-4) 누르는 자리와 표시 |
| 꺼진 채로 시작해 누르면 켜지고, 다시 누르면 꺼지는 스위치 | [11-15-8절](#sec-11-15-8) 그림자로 그리는 켜짐 |
| 문이나 덮개를 누르면 그 자리에 안쪽이 나타남 | [11-15-9절](#sec-11-15-9) 문을 덮는 안쪽 |

**공통 부품**

- **보이지 않는 누르는 자리** · `summary`에 `height:0;font-size:0;line-height:0;list-style:none`을 주면 보이지 않는다. 그 안에 폭·높이와 `margin-top`을 준 빈 `inline-block` `span`이 실제로 눌리는 영역이다. 음수 여백으로 위쪽에 그려 둔 버튼 위까지 올릴 수 있다.
- **높이** · 겹치는 화면은 높이가 같아야 맞는다. 픽셀로 고정하거나, 폭에 따라 줄어드는 그림이면 퍼센트를 쓴다. `padding-top:N%`가 높이, 퍼센트 `margin-top`·`margin-left`·`width`가 위치다. 모두 틀의 폭 기준이며 저장 후에도 남았다([부록 A-34절](#sec-a-34)).
- **한 줄 글자를 고정 높이 칸의 가운데에** · `height:0;padding:Npx 0;line-height:0`은 높이 2N인 칸의 가운데 줄에 글자를 놓는다.
- **사이트 클래스와의 관계** · [11-14절](#sec-11-14)의 11-14-1절의 `position-relative`·`position-absolute`도 겹치기 수단이다. 이 절의 방법은 클래스 없이 직접 선언만으로 겹친다. 두 방식을 한 장치에 섞은 사례는 시험하지 않았다.

<a id="sec-11-15-1"></a>
#### 11-15-1. 뒤집힌 접기 · 보이다가 누르면 사라짐

보통의 접기는 내용을 더한다. 뒤집힌 접기는 내용을 **접기 안이 아니라 뒤에** 둔다. 접기 안에는 `margin-bottom:-40000px`인 빈 블록 하나만 넣는다. 닫힌 동안 이 블록은 그려지지 않는다. 열리면 뒤따르는 내용을 4만 픽셀 위, 페이지 밖으로 끌어올린다. 바깥 틀은 `inline-block`이라 float를 감싸고, `summary` 안의 투명한 float가 틀의 높이를 잡아 아래 내용이 넘어오지 않는다.

```html
<div style="display:inline-block;width:100%;vertical-align:top;background:linear-gradient(#3f5872,#28394b);">
  <details style="display:block;">
    <summary style="display:block;list-style:none;padding:14px 16px;color:#fff6ea;">
      <div style="float:left;width:100%;margin-right:-100%;font-size:0;line-height:0;"><div style="height:38px;">&nbsp;</div></div>
      <div style="height:24px;line-height:24px;font-size:16px;font-weight:700;">{LABEL}</div>
    </summary>
    <div style="margin-bottom:-40000px;font-size:0;line-height:0;">&nbsp;</div>
  </details>
  <div style="padding:16px;background:linear-gradient(#22303f,#22303f);color:#e8edf2;">누르기 전까지 보이는 내용</div>
</div>
```

- float 높이는 보이는 제목 높이에 `summary` 아래쪽 여백을 더한 값이다(위 예제는 24 + 14 = 38).
- **스위치** · `summary`에 꺼진 스위치를 그리고, 접기 바로 뒤 블록에 켜진 스위치를 음수 `margin-top`으로 정확히 겹친다. 닫힘이 켜짐, 열림이 꺼짐이다. 꺼짐에서 시작하는 스위치는 [11-15-8절](#sec-11-15-8)을 쓴다.
- **float로 그린 칸을 날려 보낼 때** · 누르는 자리 아래에 깔려야 해서 float로 그린 칸은 조건 세 가지가 필요하다([부록 A-35절](#sec-a-35)).
  1. 접기와 그 float 사이에 높이 1px인 일반 블록을 둔다. float만 있으면 음수 여백이 적용되지 않는다.
  2. 같은 틀 안에서 그 앞에 다른 float를 두지 않는다. float는 앞선 float의 위쪽보다 높이 올라갈 수 없어 제자리에 남는다.
  3. 접기·1px 블록·float를 `height:0`인 틀로 감싼다. 바깥 틀의 높이는 float가 아니라 일반 블록에서 나오게 한다.

```html
<div style="display:inline-block;width:320px;max-width:100%;vertical-align:top;font-size:0;line-height:0;">
  <div style="background:linear-gradient(#263238,#1b2327);"><div style="padding-top:62.5%;">&nbsp;</div></div>
  <div style="height:0;">
    <details style="display:block;">
      <summary style="display:block;list-style:none;height:0;font-size:0;line-height:0;"><div style="height:0;"><span style="display:inline-block;width:30%;height:0;padding-top:40%;margin-left:6%;margin-top:-52%;vertical-align:top;">&nbsp;</span></div></summary>
      <div style="margin-bottom:-40000px;">&nbsp;</div>
    </details>
    <div style="height:1px;margin-top:-1px;">&nbsp;</div>
    <div style="float:left;width:100%;margin-right:-100%;"><span style="display:inline-block;width:30%;height:0;padding-top:40%;margin-left:6%;margin-top:-52%;vertical-align:top;border:2px solid #f2e8cf;background:linear-gradient(#c7603f,#8f3f2a);">&nbsp;</span></div>
  </div>
</div>
```

위 예제는 짙은 판 위의 작은 칸이 누르면 사라지고 다시 누르면 돌아온다. 작은 칸과 누르는 자리의 위치 값은 같다.

<a id="sec-11-15-2"></a>
#### 11-15-2. 겹침 레이어 · 누를 때마다 다음 화면

`float:left;width:100%;margin-right:-100%`인 블록은 자리를 차지하지 않는다. 다음 float가 같은 자리에 놓이고 앞의 것을 덮는다. 화면 하나가 이런 float 하나다. 둘째 화면은 접기 안에 넣고, 그 접기의 `summary`는 첫 화면의 버튼 위에 얹은 보이지 않는 누르는 자리로 만든다. 셋째 화면은 그 안에 다시 넣은 접기에 둔다.

```html
<div style="display:inline-block;width:100%;vertical-align:top;">
  <div style="float:left;width:100%;margin-right:-100%;"><div style="height:160px;border-radius:12px;background:linear-gradient(#111111,#111111);color:#e6e6e6;">첫 화면. 버튼은 왼쪽 20px, 위 100px, 120×44 자리에 그린다</div></div>
  <details style="display:block;">
    <summary style="display:block;list-style:none;height:0;font-size:0;line-height:0;"><div style="height:0;padding-left:20px;font-size:0;line-height:0;"><span style="display:inline-block;width:120px;height:44px;margin-top:100px;vertical-align:top;">&nbsp;</span></div></summary>
    <div style="float:left;width:100%;margin-right:-100%;"><div style="height:160px;border-radius:12px;background:linear-gradient(#26272b,#26272b);color:#ffffff;">둘째 화면</div></div>
  </details>
</div>
```

- 화면마다 불투명한 바탕이 있어야 아래 화면이 비치지 않는다.
- 다음 접기는 앞 접기 안, 그 화면의 float 뒤에 넣는다. 읽은 글은 아홉 겹까지 넣었다.
- 앞 단계로 돌아가는 길은 같은 자리를 역순으로 눌러 닫는 것뿐이다. 반복해 보여 주려면 마지막 단계에 "↻"를 그리고 그만큼 겹을 더 넣는다.
- 화면은 HTML이거나 배경 그림이다. 캡처 같은 화면은 고정 크기 `span`에 `background-size:100% 100%`로 깐다.

<a id="sec-11-15-3"></a>
#### 11-15-3. 누르는 순간 한 번 재생

배경 그림은 그 요소가 그려질 때 불러온다. 닫힌 접기 안에서는 그려지지 않으므로, 움직이는 WebP를 배경으로 넣으면 **접기를 여는 순간 첫 장면부터** 재생된다. 파일은 한 번만 재생되고(반복 횟수 1) 마지막 장면이 완전히 투명하게 만든다. 최종 화면 위에 음수 `margin-top`으로 겹치면, 움직임이 결과를 가렸다가 재생 후 사라진다. [11-6-5절](#sec-11-6-5)의 반복 표지와는 용도가 다르다.

```html
<details style="display:block;">
  <summary style="display:block;list-style:none;padding:10px 16px;background:linear-gradient(180deg,#5a3520,#452716);color:#fff6ea;">{BUTTON_LABEL}</summary>
  <div style="height:140px;background:linear-gradient(#2f2418,#2f2418);text-align:center;color:#f3e2bd;">최종 화면</div>
  <div style="height:140px;margin-top:-140px;text-align:center;font-size:0;line-height:0;"><span style="display:inline-block;width:284px;max-width:100%;height:140px;vertical-align:top;background-image:url('{ANIM_URL}');background-size:100% 100%;background-repeat:no-repeat;">&nbsp;</span></div>
</details>
```

- **다시 재생** · 같은 주소는 다시 시작하지 않는다. 한 번 더 누를 때마다 접기를 한 겹 더 넣고(누르는 자리는 같은 버튼 위), 같은 그림 주소 끝에 `&again=1`, `&again=2`…를 붙인다. 주소가 다르면 새 그림으로 불러와 처음부터 재생한다.
- `img`가 아니라 배경으로 넣는다. `img`는 글과 함께 불러와 독자가 열기 전에 재생이 끝난다. [11-6-5절](#sec-11-6-5)의 C(접기 안 `img`)에서 재생 막대가 나타날 수 있다는 관찰과도 구별한다.
- 움직임 아래의 최종 화면은 실제 HTML이다. 그림을 불러오지 못해도 결과는 읽힌다.
- 파일은 작게 만든다. `&again=N`마다 다시 내려받는다.
- 처음 누를 때와 다시 누를 때 모두 재생되는 것을 모바일 브라우저와 아카라이브 앱에서 확인했다([부록 A-36절](#sec-a-36)).

<a id="sec-11-15-4"></a>
#### 11-15-4. 누르는 자리와 표시

**누르는 자리 밑과 `summary` 안에는 `img`를 두지 않는다.** 저장된 글에서 `img`는 새 창 링크로 감싸였고, 사이트 스타일로 `position:relative`가 되어 있었다([부록 A-34절](#sec-a-34)). 그 위에 얹은 표시와 누르는 자리는 위치는 맞았지만 그림에 가려 보이지 않았고, 누르면 그림 보기가 열렸다. [부록 A-29절](#sec-a-29)의 02(제목 안 사진을 누르면 확대)와 같은 현상이다.

- 장치에 쓰는 그림은 `background:url()`로 넣고, 주소 보관용 `img`를 크기 0으로 둔다([6-7절](#sec-6-7)).
- 배경으로 넣은 그림은 눌러서 크게 볼 수 없다. 크게 봐야 하는 삽화는 장치 밖에 보이는 `img`로 따로 둔다.
- **표시** · 독자는 그림이 눌린다는 것을 모른다. 누르는 자리마다 작은 표시를 `summary` 안에 넣고, 글에서 한 번은 누를 수 있다고 말한다. 표시는 글의 색조에 맞춘다(작은 원, ✦, 배경으로 넣은 아이콘).
- `summary` 안의 글자와 `span`은 float 위에 그려진다. 접기를 열어도 표시는 남으므로, 다시 눌러 닫는 자리의 표시가 된다.
- 줄 전체를 누르게 하려면 그 줄을 `summary`로 삼고, 바뀌는 부분은 접기 본문에서 `height:Npx;margin-top:-Npx`로 끌어올려 겹친다. 높이를 0으로 하면 아래 줄이 따라 올라온다.

```html
<details style="display:block;">
  <summary style="display:block;list-style:none;padding:2px 0;line-height:21px;">☐ {ITEM}</summary>
  <div style="height:23px;margin-top:-23px;font-size:0;line-height:0;"><span style="display:inline-block;width:14px;height:21px;line-height:21px;font-size:17px;font-weight:700;color:#d2694a;vertical-align:top;">✓</span></div>
</details>
```

<a id="sec-11-15-5"></a>
#### 11-15-5. 폭에 따라 줄어드는 그림 위의 장치

그림이 화면 폭에 맞춰 줄어들면 픽셀 위치는 어긋난다. 틀의 폭을 1로 보고 모든 값을 퍼센트로 쓴다.

- 그림 칸 · `display:inline-block;width:100%;height:0;padding-top:(세로÷가로×100)%`에 배경 그림.
- 누르는 자리와 덮는 칸 · `width`, `margin-left`, `margin-top`, `padding-top`(높이)을 모두 틀 폭에 대한 퍼센트로.
- 인물 누끼를 칸 위로 튀어나오게 겹칠 때는 인물을 `inline-block` 배경으로 그리고 칸은 일반 블록으로 둔다. 글자 층인 인물이 블록 배경인 칸 위에 그려진다.
- 배경 위치의 퍼센트는 "남는 공간의 비율"이다. 그림이 칸보다 크면 100%를 넘는 값도 쓴다.

<a id="sec-11-15-6"></a>
#### 11-15-6. 장치용 그림의 보관

읽은 글에서 관찰한 내용이다. 원리는 확정하지 못했다([부록 A-33절](#sec-a-33)).

- 배경으로 쓴 움직이는 WebP 여섯 장은 그 글 안에 `img`로 올라와 있지 않았다. 다른 글에 올린 그림의 주소를 가져다 쓴 것이다. 작성자는 개인 채널에 올려 두고 끌어다 쓰는 방식이라고 설명했다.
- 주소 뒤에 `&again=N`을 덧붙여도 그림은 열렸다.
- 같은 글에 올린 그림을 쓸 때는 [6-7절](#sec-6-7)대로 보관용 `img`를 둔다. 다른 글의 주소를 쓸 때는 그림 한 장으로 먼저 시험한다.

**두 겹 글자색** · 같은 글은 어두운 글자를 두 겹으로 감쌌다. 바깥에 밝은 색, 안쪽 `span`에 어두운 색이다. 어두운 테마가 안쪽 색을 지우면 바깥의 밝은 색으로 돌아가게 하려는 것으로 보인다. 의도는 추정이며 테마별 표시는 보지 못했다. 고정된 밝은 바탕의 글자는 [10-1-7-1절](#sec-10-1-7-1)을 따른다.

<a id="sec-11-15-7"></a>
#### 11-15-7. 쓸 때와 한계

- 장치는 **동작을 보여 줄 때** 쓴다(스위치, 설치 단계, 전후 비교). 독자에게 꼭 필요한 정보를 장치 안에만 두지 않는다. 닫힌 상태만 봐도 무엇에 관한 구역인지 알 수 있어야 한다.
- 한 글에 한두 개. 장치마다 치수를 맞추고 360px에서 따로 확인한다.
- 저절로 되돌아가지 않는다. 모두 연 독자는 새로 고칠 때까지 마지막 상태를 본다.
- 검색, 복사, 화면 낭독은 모든 겹을 한꺼번에 읽는다([11-13절](#sec-11-13)의 11-13-2절 복사 경계와 같은 문제다). 겹마다 글자를 짧게 쓴다.
- 닫는 버튼을 따로 둘 수는 없다. 접기를 여닫는 것은 그 `summary`뿐이다. 긴 내용을 접어 둘 때는 "다시 누르면 접힘"을 제목에 적는다.
- 호버·누름 효과, 블록 기울이기, 그림 파일이 아닌 움직임은 이 절의 방법으로 만들 수 없다. 사이트 클래스로 가능한 범위는 [11-14절](#sec-11-14)을 본다.

<a id="sec-11-15-8"></a>
#### 11-15-8. 꺼짐에서 시작하는 스위치 · 켜진 모습을 그림자로 그리기

`summary`에 꺼진 스위치를 그리고 접기 본문에서 켜진 스위치를 겹친다. 겹친 것이 일반 요소면 그 요소가 누름을 가로막아 **켜진 스위치를 눌러도 꺼지지 않는다**. 켜진 모습을 `box-shadow`와 `text-shadow`로 그리면 막히지 않는다. 그림자는 보이기만 하고 눌리지 않으므로 누름이 아래의 `summary`에 닿는다. 게시 후 확인했다([부록 A-36절](#sec-a-36)).

```html
<details style="display:block;background:linear-gradient(#2c1d3a,#2c1d3a);">
  <summary style="display:block;list-style:none;padding:12px 16px;"><div style="display:inline-flex;width:100%;box-sizing:border-box;align-items:center;gap:10px;vertical-align:top;"><div style="flex:1 1 0;min-width:0;font-size:16px;line-height:30px;font-weight:700;color:#ffffff;">{LABEL}</div><span style="display:inline-block;width:54px;height:30px;box-sizing:border-box;padding:3px;border-radius:15px;background:linear-gradient(#5a4569,#5a4569);font-size:0;line-height:0;"><span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:linear-gradient(#cdbbd8,#cdbbd8);vertical-align:top;">&nbsp;</span></span></div></summary>
  <div style="height:0;padding:0 16px;text-align:right;font-size:0;line-height:0;"><span style="display:inline-block;width:54px;height:30px;box-sizing:border-box;padding:3px;border-radius:15px;text-align:right;vertical-align:top;box-shadow:0 -42px 0 #cf62ae;"><span style="display:inline-block;width:24px;height:24px;border-radius:50%;vertical-align:top;box-shadow:0 -42px 0 #ffffff;">&nbsp;</span></span></div>
  <div style="padding:0 16px 16px;font-size:15px;line-height:1.7;color:#fff1fa;">켜면 보이는 내용</div>
</details>
```

- **올릴 거리** · 스위치 위쪽 끝에서 `summary` 아래쪽 끝까지다. 위 예제는 스위치 30 + 아래 여백 12 = 42. 바탕과 손잡이의 두 그림자에 같은 값을 쓴다.
- 올릴 거리는 스위치 높이 이상이어야 한다. 그림자는 자기 요소와 겹치는 부분이 그려지지 않는다.
- 제목 줄의 높이는 픽셀로 고정한다. 제목이 두 줄이 되면 스위치가 어긋나므로 360px에서 한 줄에 들어가는 길이로 쓴다.
- 손잡이에 기호를 넣으려면 안쪽 `span`에 글자를 두고 `color:transparent;text-shadow:0 -42px 0 {색};background-color:rgba(0,0,0,0.004);`를 준다.
- 그림자는 한 가지 색이다. 켜진 바탕에 그라데이션은 쓸 수 없고, 손잡이가 미끄러지는 움직임도 없다.
- 체크박스, 별표, 버튼의 눌린 상태에도 같은 방법을 쓸 수 있다.

<a id="sec-11-15-9"></a>
#### 11-15-9. 문을 열면 안쪽이 문을 덮는 접기

보통의 접기는 제목 아래로 늘어난다. 문·서랍·봉투처럼 **그 자리에서** 안쪽이 보여야 할 때는 `summary`를 문 그림으로 만들고, 안쪽을 `inline-flex` 블록 하나로 묶어 음수 `margin-top`으로 끌어올린다. 폭이 변해도 비율이 유지되도록 모두 퍼센트로 쓴다. 게시 후 확인했다([부록 A-36절](#sec-a-36)).

```html
<div style="max-width:420px;margin:0 auto;font-size:0;line-height:0;">
  <details style="display:block;">
    <summary style="display:block;list-style:none;background:url('{DOOR_IMG}') 50% 0% / 100% 100% no-repeat,linear-gradient(#3767c0,#3767c0);"><div style="padding-top:160%;">&nbsp;</div></summary>
    <div style="display:inline-flex;width:100%;box-sizing:border-box;align-items:stretch;vertical-align:top;margin-top:-150%;background:linear-gradient(#0b1433,#070d22);">
      <div style="flex:0 0 0px;min-width:0;padding-top:150%;">&nbsp;</div>
      <div style="flex:1 1 0;min-width:0;box-sizing:border-box;padding:16px;font-size:16px;line-height:1.7;color:#eef3ff;">안쪽 내용</div>
    </div>
  </details>
</div>
```

- **숫자** · 160%는 문 그림의 세로÷가로×100이다. 150%는 거기서 **닫을 때 누를 자리** 10%를 뺀 값이며, `margin-top`과 폭 0인 칸의 `padding-top`에 똑같이 쓴다. 전부 덮으면 다시 닫을 수 없다.
- 폭 0인 칸은 안쪽의 최소 높이를 잡는다. 내용이 짧아도 문이 비치지 않고, 길면 아래로 늘어난다.
- 안쪽은 `inline-flex`로 둔다. 일반 블록이면 `summary`의 글자가 안쪽 위에 비친다.
- `summary`에 사이트의 움직임 클래스(`spinner-grow` 등)를 넣으면 로컬 확인에서 안쪽 위로 비쳐 나왔다. 움직임이 필요하면 문 그림을 움직이는 WebP로 만든다([11-6-5절](#sec-11-6-5)).
- 문패 글자는 그림에 넣지 않고 `summary` 안에 쓴다. 높이를 차지하지 않게 `display:inline-block;width:100%;height:0;vertical-align:top` 틀로 감싼다. 일반 블록에 `height:0`만 주면 안쪽 음수 여백이 밖으로 새어 문의 높이가 바뀐다.

---

<a id="sec-11-16"></a>
### 11-16. 배경으로 만드는 모양 틀 · 아치 카드와 버튼 아이콘 **[증보]**

**먼저 고른다.** 보이는 `img`에 모서리와 그림자를 직접 주는 방법은 [11-1-5-5절](#sec-11-1-5-5)에 있다. HTML 모드에서는 그 방법이 통하고, 사진을 눌러 크게 볼 수 있다. 이 절은 그림을 **배경으로 깔고 틀의 모양으로 자르는** 방법이다. 아래 경우에 쓴다.

| 상황 | 고를 방법 |
|---|---|
| 사진을 둥글게만 하면 됨, 눌러서 크게 봐야 함 | [11-1-5-5절](#sec-11-1-5-5) 보이는 `img` |
| 네모 원본을 아치·원형으로 **잘라** 보여 줌, 원본을 미리 깎고 싶지 않음 | 이 절의 모양 틀 |
| 원본의 일부만 확대해 보여 줌(가장자리 여백 잘라 내기) | 이 절 · `background-size`와 `background-position` |
| 그림 위에 누르는 자리나 표시를 올림 | 이 절과 [11-15-4절](#sec-11-15-4) |

배경으로 옮기면 잃는 것: 눌러서 크게 보기, 길게 눌러 저장. 틀에는 스스로의 높이가 없으므로 높이를 준다. 보관용 `img`는 [6-7절](#sec-6-7)대로 둔다.

<a id="sec-11-16-1"></a>
#### 11-16-1. 아치·원형 틀

**상태** · 아치 틀(배경 그림, 안쪽 1px 선, 퍼센트 높이)은 게시 후 확인했다([부록 A-35절](#sec-a-35)). 원형과 금테는 로컬 확인이다.

높이를 주는 두 방법:

- **고정 높이** · 폭이 줄지 않는 작은 틀. 안쪽 `div`에 `height:Npx`.
- **비율 높이** · 폭에 따라 줄어드는 틀. 안쪽 `div`에 `padding-top:N%`(틀 폭의 퍼센트). [11-6-5절](#sec-11-6-5)의 정사각형 표지와 같은 원리다.

원본을 미리 깎지 않은 아치(폭 380, 세로 520 비율):

```html
<div style="display:inline-block;width:380px;max-width:100%;vertical-align:bottom;border-radius:190px 190px 6px 6px;background:url('{ARCA_IMG}') 50% 40% / auto 116% no-repeat;box-shadow:inset 0 0 0 1px rgba(216,192,138,0.8);font-size:0;line-height:0;">
  <div style="padding-top:136.842%;font-size:0;line-height:0;">&nbsp;</div>
</div>
```

금테를 두른 둥근 그림:

```html
<div style="max-width:860px;margin:0 auto;padding:2px;border-radius:26px;background:linear-gradient(135deg,#e6cf98,#9c7c42);">
  <div style="border-radius:24px;background:url('{ARCA_IMG}') 50% 50% / cover no-repeat;font-size:0;line-height:0;">
    <div style="padding-top:62%;">&nbsp;</div>
  </div>
</div>
```

원형(고정 크기):

```html
<span style="display:inline-block;width:120px;padding:2px;border-radius:50%;background:linear-gradient(135deg,#e6cf98,#9c7c42);vertical-align:middle;font-size:0;line-height:0;"><span style="display:inline-block;width:120px;height:120px;border-radius:50%;background:url('{ARCA_IMG}') 50% 20% / cover no-repeat;">&nbsp;</span></span>
```

- 위쪽 반경을 폭의 절반으로 주면 반원이 된다. 폭이 줄면 브라우저가 반경을 같이 줄인다.
- 안쪽 반경 = 바깥 반경 − 테 두께.
- `cover`는 넘치는 쪽을 자른다. `auto 116%`처럼 크기를 직접 주면 원본의 가장자리 여백을 잘라 낼 수 있다. 보이는 부분은 `background-position`으로 옮긴다(`50% 0%`는 위쪽, `50% 20%`는 얼굴 쪽).
- 투명한 누끼는 같은 `background` 목록에서 `url()` 뒤에 `linear-gradient`를 두어 바탕색을 깐다.
- 이어 붙인 `img` 조각의 모서리는 조각에서 둥글릴 수 없다. 네모로 두거나 첫 조각과 끝 조각만 모양 틀에 넣는다.

<a id="sec-11-16-2"></a>
#### 11-16-2. 아치 인물 카드

**상태** · 로컬 확인. 완성된 모습은 실제 게시글 화면에서 봤으나 그 글의 HTML은 읽지 못했다. 선택형 카드와 요약은 [11-12절](#sec-11-12)의 11-12-1절을 함께 본다.

네모 원본을 아치 초상으로 보여 주고 아래에 이름판을 붙인다. 카드는 `inline-block`이라 넓은 화면에서 여러 장, 360px에서 두 장씩 놓인다.

```html
<div style="text-align:center;">
  <div style="display:inline-block;width:168px;max-width:44%;vertical-align:top;margin:0 4px 18px;">
    <div style="padding:3px;border-radius:84px 84px 14px 14px;background:linear-gradient(180deg,#b9853f,#7a4a1c);">
      <div style="border-radius:81px 81px 0 0;background:url('{ARCA_IMG}') 50% 0% / cover no-repeat;font-size:0;line-height:0;"><div style="height:200px;">&nbsp;</div></div>
      <div style="padding:7px 4px;border-radius:0 0 11px 11px;background:linear-gradient(#4a1a1c,#4a1a1c);font-size:16px;font-weight:700;color:#f0d9a0;">{NAME}</div>
    </div>
    <div style="margin-top:6px;font-size:13px;">{ROLE}</div>
  </div>
</div>
```

- 카드 블록을 인물 수만큼 반복한다. 이름은 그림 파일에 넣지 않고 이름판에 글자로 쓴다.
- 카드 아래 설명은 페이지 바탕 위에 놓이므로 글자색을 주지 않고 테마색을 물려받게 한다([10-1-7-1절](#sec-10-1-7-1) ①).

<a id="sec-11-16-3"></a>
#### 11-16-3. 버튼·접기 제목의 아이콘

아이콘은 글자 옆에 나란히 놓는 작은 누끼 그림이다. 두 가지 넣는 법이 있다.

| 놓는 곳 | 넣는 법 | 이유 |
|---|---|---|
| 링크 버튼([11-1-6절](#sec-11-1-6))의 글자 옆 | 폭을 정한 `span` 안의 `img` 또는 배경 `span` | 링크 안의 `img`는 링크와 함께 눌린다([부록 A-29절](#sec-a-29) 01) |
| 접기 제목(`summary`) 안, 누르는 자리 위 | **배경 `span`** | `summary` 안의 `img`를 누르면 접기가 아니라 그림 보기가 열린다([11-15-4절](#sec-11-15-4)) |

접기 제목의 아이콘(배경):

```html
<details>
  <summary style="padding:12px 16px;border:1px solid #c9a24a;border-radius:26px;background:linear-gradient(180deg,#1f4f49,#163f3a);text-align:center;font-size:16px;font-weight:700;color:#f3e6c0;"><span style="display:inline-block;width:26px;height:26px;vertical-align:middle;font-size:0;line-height:0;background:url('{ICON_URL}') 50% 50% / contain no-repeat;">&nbsp;</span>&nbsp; {LABEL}</summary>
  <div style="margin-top:10px;padding:16px 18px;border-radius:18px;background:linear-gradient(180deg,#1b2b29,#152220);font-size:14px;line-height:1.8;color:#e7efe9;">접어 둔 내용</div>
</details>
```

- 아이콘은 22~34px. 줄 높이보다 크면 제목 띠가 두꺼워진다.
- 아이콘은 장식이다. 제목 글자만으로 뜻이 통해야 한다.
- 2배 크기로 내보낸 투명 그림을 쓴다. ZWJ 이모지 조합은 쓰지 않는다([04장](#sec-ch04)).
- `text-align:center`인 제목에서는 기본 펼침 표시가 글자 바로 앞에 놓인다. 표시를 남기는 기준은 [11-1-2절](#sec-11-1-2)을 따른다.

<a id="sec-11-16-4"></a>
#### 11-16-4. 작은 그림 여러 개를 한 장으로 올리기

아이콘이나 표정을 여러 개 쓸 때 가로 한 줄로 이어 붙인 그림을 **한 번만** 올리고, 칸마다 다른 부분을 보여 준다. 보관용 `img`와 바꿀 주소도 하나로 준다. 게시 후 확인했다([부록 A-36절](#sec-a-36)).

```html
<div style="display:inline-flex;width:100%;box-sizing:border-box;gap:8px;vertical-align:top;font-size:0;line-height:0;">
  <div style="flex:1 1 0;min-width:0;border-radius:12px;background:url('{STRIP_IMG}') 0% 50% / 500% 100% no-repeat;"><div style="padding-top:100%;">&nbsp;</div></div>
  <div style="flex:1 1 0;min-width:0;border-radius:12px;background:url('{STRIP_IMG}') 25% 50% / 500% 100% no-repeat;"><div style="padding-top:100%;">&nbsp;</div></div>
  <div style="flex:1 1 0;min-width:0;border-radius:12px;background:url('{STRIP_IMG}') 50% 50% / 500% 100% no-repeat;"><div style="padding-top:100%;">&nbsp;</div></div>
  <div style="flex:1 1 0;min-width:0;border-radius:12px;background:url('{STRIP_IMG}') 75% 50% / 500% 100% no-repeat;"><div style="padding-top:100%;">&nbsp;</div></div>
  <div style="flex:1 1 0;min-width:0;border-radius:12px;background:url('{STRIP_IMG}') 100% 50% / 500% 100% no-repeat;"><div style="padding-top:100%;">&nbsp;</div></div>
</div>
```

- 그림이 N칸이면 크기는 `N×100% 100%`, 왼쪽에서 k번째 칸의 위치는 `(k−1)÷(N−1)×100%`다. 5칸은 0·25·50·75·100, 4칸은 0·33.333·66.667·100이다.
- 이어 붙일 그림은 칸 크기를 모두 같게 맞추고 사이를 띄우지 않는다. 간격과 둥근 모서리는 HTML에서 준다.
- 같은 그림의 한 칸만 글 곳곳에 프로필 사진처럼 쓸 수 있다. 원형은 고정 크기 칸에 `border-radius:50%`를 준다.
- 작은 그림에 쓴다. 큰 그림은 이어 붙이면 파일이 커지고 화질을 유지하기 어렵다.

---

<a id="ch12"></a>
## 12. 최종 검수와 오류 해결

| 시점 | 확인할 내용 |
|---|---|
| 게시 전 | [7-3-3절](#sec-7-3-3) 정리 → [12-1절](#sec-12-1) 코드와 누락 → [12-2절](#sec-12-2) 원고와 의도 → [12-3절](#sec-12-3) 미리보기 |
| 게시 후 | [12-4절](#sec-12-4) 기기와 테마 → [12-4-1절](#sec-12-4-1) 저장 단계별 대조 → [12-5절](#sec-12-5) 확인 범위 구분 |
| 등록 실패 | [12-6절](#sec-12-6)에서 원문 보관과 오류 원인 확인 |
| 사진이 찌그러지거나 여백이 바뀜 | [11-1-5-4절](#sec-11-1-5-4)의 HTML 크기와 CSS 충돌 → [11-1-5-5절](#sec-11-1-5-5)의 사진·부모 구분 → [부록 A-31절](#sec-a-31)과 [부록 A-32절](#sec-a-32)의 기기별 차이 |
| 사진을 누르면 확대되거나 카드의 일부만 눌림 | [11-1-5-6절](#sec-11-1-5-6)에서 접기 제목을 확인하고 [11-1-6-1절](#sec-11-1-6-1)에서 링크가 감싼 범위 확인 |
| MP4가 시작하지 않거나 계속 반복됨 | [11-1-5-7절](#sec-11-1-5-7)에서 실제 주소와 조작부 확인 → [부록 A-30절](#sec-a-30)의 시작·반복 결과 대조 |
| WebP에 재생 버튼이 뜸 | [11-6-5절](#sec-11-6-5)의 배치와 보관용 이미지 확인 → [부록 A-28절](#sec-a-28)의 PC·모바일 차이 대조 |
| **[증보]** 눌러도 반응이 없거나 표시가 안 보임 | [11-15-4절](#sec-11-15-4)에서 누르는 자리 밑에 `img`가 있는지 확인 → [부록 A-34절](#sec-a-34)의 실측과 대조 |
| **[증보]** 켜진 스위치를 눌러도 꺼지지 않음 | 켜진 모습을 일반 요소로 겹쳤는지 확인 → [11-15-8절](#sec-11-15-8)의 그림자 방식으로 바꿈 |
| **[증보]** 저장했는데 그림이 비어 있음 | 주소를 받은 지 1시간이 지났는지 `expires` 확인 → [6-7절](#sec-6-7) |
| **[증보]** 사라져야 할 칸이 그대로 있음 | [11-15-1절](#sec-11-15-1)의 세 조건(1px 블록, 앞선 float, 높이 0 틀) 확인 |

<a id="sec-ch12"></a>
### 검수 · Validation

<a id="sec-12-1"></a>
#### 12-1. 코드와 누락 항목 검사 · Mechanical Checks

After the cleanup in Section 7-3-3, inspect actual tags and live style attributes for:

- blocked tags from Section 6-1;
- direct CSS declarations from Section 6-1, including positioning offsets, overflow, selection, animations and transforms. Allow `gap` only in the scoped wrapping recipes.
- class names, carrier tags and ancestors against Section 6-10. Keep editor-provided image classes separate. Recheck relocated `span` classes after editing.
- zero-width parents of nonzero artwork, a sticky layer without a bounded scroll area, or an overlay that blocks links, controls or the reading view.
- CSS `url()` outside the exact Section 6-7 use. Check the element, background property, host, same-post upload, intact signed query and retained source image. If the upload origin is unknown, flag it for review;
- selectors, at-rules, and HTML comments;
- event handlers and unsafe URL schemes;
- any U+200D zero-width joiner, raw or as `&zwj;` / `&#8205;` / `&#x200D;`, including inside ZWJ emoji (Section 6-1);
- version numbers, item counts, or dates that disagree between badge, body text, link
  URL, and filename;
- a stated version that does not match the artifact actually being distributed;
- version-pinned download URLs in a post meant to stay current (Section 10-2-6);
- section titles written as sentences or slogans, or eyebrow and title repeating each
  other (Section 8-1-3);
- **[증보]** 자료에도 사전에도 없는 단어, 뜻을 알 수 없는 영어 제목, 말투가 섞인 구역([5-14절](#sec-5-14));
- model-written hero decks, taglines, or slogans the user did not request (Section 5-12);
- item descriptions longer than two lines at about 360px, reasons or background the
  reader does not act on, and facts stated more than once (Section 5-12);
- missing explicit table/cell borders where editor defaults would leak through;
- table-based card grids lacking `border-collapse:separate`, `border-spacing`, or table `border:0`;
- tables wrapping non-tabular single-column content, where sibling `div` blocks belong;
- layout tables missing `border:0` at any of the three levels: `table`, `tr`, `td`;
- accidental content in screenshot insertion cells;
- visible `img` elements missing the default `max-width:100%` without a checked alternative (Section 11-1-5-4), an `img` inside a `td` or `th`, or a visible image file wider than about 860px outside a fixed-width wrapper (Sections 6-3, 11-1-5-3, [EV-ARCA-IMG-006]). Check the hidden Section 6-7 source separately.
- conflicting HTML and CSS dimensions, percentage HTML width, a minimum width larger than the available space, or a square ratio on a non-square photo (Sections 11-1-5-4, 11-1-5-5).
- a link with no visible destination label, nested links, card padding outside the link, or essential instructions present only in `alt` or in the image.
- a replaced video source such as `/blocked.mp4`, a missing playback control, or instructions that require an unconfirmed autoplay or single-play result.
- an image inside a `display:table` wrapper, or a hero built with `display:table` (Section 6-3);
- a rounded background block whose touching overlay or outer wrapper lacks the same `border-radius` (Section 11-6-1). A photo inset by padding may use a separate inner radius (Section 11-1-5-5).
- a `background:url()` block with text placed directly on the photo, without a gradient overlay (Section 6-7);
- screenshot cells that rely on `min-height` or are reported as verified without save/reload evidence;
- text-card rows that exceed the mobile column budget;
- tiny, low-contrast, or accent-colored body prose;
- fixed dark text on bare theme backgrounds or inherited theme text on fixed white paper,
- reliance on the old `0.004` adjustment alone, `!important` or `-webkit-text-fill-color` to keep ink visible,
- essential copy drawn with `background-clip:text` or a `background` shorthand ending in `text`, including an apparently readable result that lost its accent colors (Section A-26),
- A4 text without an opaque light surface, a visible zero-offset shadow, or the final background adjustment after any `background` shorthand (Section 10-1-7-1),
- a later shadow or background declaration that replaces the intended ink or existing surface,
- a transparent `summary` or ancestor hiding a native marker, or `currentColor` inside a transparent label,
- exact-fit sibling `inline-block` elements that depend on source whitespace, or a `font-size:0` parent whose text children lack an explicit size (Section 10-2-4),
- color-only warnings and controls.

Do not scan displayed code text as if it were a live style attribute.

<a id="sec-12-2"></a>
#### 12-2. 의도와 디자인 점검 · Intent and Design Checks

- Does the result contain every requested content item?
- Does the chosen direction match the confirmed or delegated brief?
- Were design authority and Visual Ambition inferred separately?
- If `더 예쁘게` rejected an existing aesthetic, was the direction genuinely reconsidered rather than recolored?
- Is a safe baseline being rejected merely for being familiar? If so, restore it when it is the better fit.
- If originality was requested, is there at least one meaningful content-specific decision?
- If Showcase was requested, is there a memorable focal scene (per Section 5-7 — neither vividness nor restraint assumed)?
- Does one dominant family remain visible throughout the post?
- Are repeated elements consistent where consistency communicates meaning?
- Do variation and decoration improve scanning instead of satisfying a quota?
- Is the most important information obvious in the first screenful?
- Do section differences come from information roles rather than arbitrary styling changes?
- Does each material or motif connect to the content metaphor?
- Is `gradient + bordered card` being repeated from habit when another information structure would fit better?
- Do header roles reflect information hierarchy rather than cosmetic color swaps?
- Does the palette pass Section 10-1-3 without muddy role collapse or unsupported luxury tropes?
- In each scene, does exactly one element win the first look (Section 11-2 staging diagnostics)?
- Does Korean typography remain coherent when preferred Latin or Korean fonts are unavailable?
- Do oversized Hangul titles avoid 1-syllable orphans at 360px, and do numbered/tagged lists use hanging-indent `display:table` rows instead of wrapping under their badges (Sections 11-1-4, 11-1-12, 10-1-9)?
- Did the macro silhouette fit the content instead of defaulting to one uniform bordered rectangle (Section 8-1-6)?
- If decoration is mentally removed, does the information hierarchy still hold?

<a id="sec-12-3"></a>
#### 12-3. 미리보기로 디자인 판단하기 · Aesthetic Preview Gate

Do not rank a candidate as `best`, `premium`, `luxury`, `high-end`, or `most polished` from source code alone.

**Before/after critique loop.** Run it once on every Standard or Full build, and on Minimal builds when the first screen feels weak:

1. Look at the first screen (desktop, then about 360px). Name the single largest problem in one concrete sentence — not "hierarchy could be better" but "the version badge is read before the title" or "the hero and the feature list have the same weight".
2. Fix that one problem, usually by resizing, re-spacing, or quieting a competitor (Section 8-2-4) rather than adding an effect.
3. Look again at the same widths and confirm the sentence no longer holds. Then check the generic test (Section 5-9).
4. Compare the actual reading views in light and dark themes. Check pale surfaces, headings, nested text, markers and controls (Section 10-1-7-1).

When rendering is available, perform the loop on rendered screenshots. When rendering is unavailable, perform it by reading element order, font sizes, and spacing in the HTML, and say that the critique is predicted, not observed.

When rendering is unavailable:

- do not certify aesthetic superiority;
- compare literal palette roles, first-viewport structure, Korean fallback, and staging diagnostics against Sections 8-2, 11-2, 11-3, and 10-1;
- Delegated Design may proceed without another question, but selects provisionally from the concrete quality criteria rather than claiming that it has visually inspected the result.


<a id="sec-12-4"></a>
#### 12-4. 환경별 확인 · Environment Checks

When practical, inspect:

1. editor state after paste;
2. saved post after reload;
3. PC light theme;
4. PC dark theme;
5. mobile app and mobile web, light and dark separately, including the narrowest content width.
6. expanded and collapsed `details` states;
7. links, image slots, tables, and code blocks.

For download sections, also inspect label color and the full perimeter around the controls. A correct button face can still be surrounded by unintended editor-owned table or cell lines.


<a id="sec-12-4-1"></a>
##### 12-4-1. 저장 단계별 대조

1. 붙여넣기 전 원문을 보관한다. 기준 예시와 비교할 속성을 구분한다.
2. HTML 모드에서 일반 편집으로 전환한 직후 변화를 기록한다.
3. 수정 등록 후 글을 새로 열고 출력과 실제 조작을 확인한다. 화면 너비, 테마, 브라우저를 함께 기록한다.
4. 다시 수정 화면의 HTML을 비교한다. 이 값에는 재편집 과정의 변화도 반영될 수 있다. 차이가 처음 확인된 단계까지만 기록한다.
5. 태그 유지, 속성 유지, 시각 효과, 조작 성공을 별도로 판정한다. 예를 들어 두 접기 항목이 보이는 것만으로 하나를 열 때 다른 하나가 닫힌다고 결론짓지 않는다.

**모바일 비교 기록** · 같은 글을 앱 라이트, 앱 다크, 웹 라이트, 웹 다크에서 각각 확인한다. 가능하면 테마 전환 직후와 새로고침 후를 구분한다. 결과가 다르면 둘 다 기록한다. 시험하지 않은 칸에는 ‘미확인’이라고 쓴다.

**PC와 앱의 색 비교** · 같은 글에서 PC 라이트·다크와 앱 라이트·다크를 기록한다. 모바일 웹은 별도 열에 둔다. 먼저 선택을 해제하고 색표와 본문, 강조 구절, 마지막 줄을 비교한다. 다음으로 접기를 펼치고 본문과 서명을 확인한다. ‘읽힘’, ‘색 구별’, ‘선택 가능’, ‘평문 일치’를 각각 기록한다.

| 검사 | 확인할 내용 |
|---|---|
| 글자 | 일반 테마색과 흰색·크림색 바탕을 구분한다. 제목, 작은 글자, 여러 줄, 강조색, 선택 전후를 비교한다 |
| 보정 | `color`, `text-shadow`, `background`와 `background-color`의 순서를 재편집 HTML에서 확인한다. 실제 글자와 기준선을 따로 비교한다 |
| 배치 | 저장 뒤 두 칸 사이의 공백, 부모·자식 글자 크기, 오른쪽 끝, 긴 문장 줄바꿈을 확인한다 |
| 접기 | 첫 상태, 삼각형 표시, 제목을 눌렀을 때의 열림과 닫힘, 펼친 본문을 각각 기록한다 |
| 사진 | 원본 가로세로비와 실제 모양, 고정 높이, 테두리 안팎의 간격을 확인한다. 입력과 재편집본의 `img` 및 직계 부모 `div`를 따로 비교한다. |
| 사진이 있는 접기·카드 | 사진, 제목, 안쪽 빈칸을 따로 누른다. 확대·접기·외부 확인창·도착을 나눠 기록한다. 사진이 빠져도 설명과 목적지가 보이는지 확인한다. |
| MP4 | 재편집 `src`·`poster`·`autoplay`·`loop`를 대조한다. 누르기 전, 처음 재생한 뒤, 한 주기가 지난 뒤의 동작과 소리·전체 화면을 각각 기록한다. |
| 움직이는 WebP | 재생 전후의 조작부와 투명 영역, 직접 누르기 전의 움직임, 한 주기를 지난 뒤 반복 여부를 나눠 확인한다. 접기는 다시 열어 본다([부록 A-28절](#sec-a-28)). |
| 복사 | 부록 A-22절의 세 줄을 일반 텍스트 편집기에 붙여넣고 `&`, `<기록>`, 숫자, 맨 앞과 끝, 줄 수를 원문과 대조한다 |
| 인라인 공백 | 부록 A-26절 E의 ‘나비’ 앞뒤를 확인한다. 보통 공백(U+0020)과 줄바꿈 없는 공백(U+00A0)은 화면에서 비슷하게 보인다 |

**접기와 노트를 함께 쓴 글의 최종 점검**

- [ ] 조작 전에도 제목과 사용법이 보인다. 조작은 한 번에 하나씩 시도하고 다시 닫아 본다.
- [ ] 가장 좁은 본문에서 한 열, 여러 열, 전부 펼친 상태를 확인한다. 손잡이가 가려지거나 옆으로 밀리지 않는다.
- [ ] 문자 단서만으로 결말에 도달할 수 있다. 색·가림판이 사라져도 문제가 없는 내용만 들어 있다.
- [ ] 전체 닫기 → 일부 열기 → 전체 열기 → 일부 다시 닫기 순으로 시험한다. 매번 선택을 풀고 다시 클릭해 평문을 붙여넣는다. 제목·순서·중복·앞뒤 공백·마지막 개행과 `<`, `&`를 확인한다.
- [ ] 창을 좁혔다 넓히고 실제 표시 문구와 복사 결과를 각각 확인한다. 접힌 자식이 있는 부모를 닫은 경우도 따로 확인한다.
- [ ] 좌표 그림은 부모 폭, 겹침, 기준선과 잘림을 확인한다. 움직임을 끄거나 마우스를 쓸 수 없어도 핵심 내용이 보인다.
- [ ] 로컬 미리보기 전용 버튼과 검수 표식이 없다. 실제 게시 화면·앱·테마는 직접 확인한 환경만 기록한다.

<a id="sec-12-5"></a>
#### 12-5. 검수 단계별 증거 · Review Layers

Do not collapse these three activities into one claim:

- **Self-check** — the builder runs Sections 12-1 and 12-2 to reduce omissions. This is useful but is not independent proof.
- **Environment verification** — the result is observed after actual Arca paste, save, and reload in the stated theme/device.
- **External audit** — a separate human, model instance, or tool reviews the result without inheriting the builder's assumptions.

The same model MUST NOT treat its own final review as proof of correctness. External audit can find design or reasoning defects, but only target-environment observation can prove sanitizer survival.

<a id="sec-12-6"></a>
#### 12-6. 등록 오류 대처 · Registration Errors

When Arca refuses to register or save a post:

1. Back up the title, the current HTML, and every uploaded image URL (keep signed query strings such as `expires` and `key`) before reloading, logging out, or clearing cookies.
2. Check both literal and encoded U+200D (Core Card rule 2). A recorded registration failure involved one joined sequence [EV-ARCA-ZWJ-005].
3. For a `CSRF error`, check sign-in and session state. Preserve the draft before reopening the editor. Attribute the error to a markup change only when a comparison supports it.
4. Never ask the user to paste session cookies or CSRF tokens.

---

<a id="cha"></a>
## 부록 A. 실험 근거와 변경 기록

**게시글 작성자**는 아래 표에서 증상과 관련된 시험을 찾아 관찰 환경과 한계를 확인한다. **가이드 개정자**는 [부록 A-1절](#sec-a-1)부터 [부록 A-5절](#sec-a-5)까지의 검증 절차와 근거 기록 양식을 먼저 읽는다.

| 판 | 주요 내용 | 실험과 개정 기록 |
|---|---|---|
| 초기 근거 | 편집기에서 확인한 개별 서식과 로컬 검수 기록 | [부록 A-5절](#sec-a-5) |
| v7.0 | 서식 보존, 반응형 배치, 상호작용 | [부록 A-6절](#sec-a-6) ~ [부록 A-14절](#sec-a-14) |
| v7.1 | 사이트 클래스, 복사 범위, 좌표와 합성 | [부록 A-15절](#sec-a-15) ~ [부록 A-19절](#sec-a-19) |
| v7.2 | 밝은 바탕의 글자색, 두 칸 배치, 선택 영역 | [부록 A-20절](#sec-a-20) ~ [부록 A-23절](#sec-a-23) |
| v7.3 | 나비 정원, 장식 글자, 실제 문단과 접기 | [부록 A-24절](#sec-a-24) ~ [부록 A-27절](#sec-a-27) |
| v7.4 | 공유용 구성과 탐색 경로 개편 | [개정 요약](#rev74) |
| v7.5 | 움직이는 WebP, 재생 조작부와 투명 배경 | [부록 A-28절](#sec-a-28) · [개정 요약](#rev75) |
| v7.6 | 사진·접기·링크, MP4, 크기와 장식, 정사각형 액자 | [부록 A-29절](#sec-a-29) ~ [부록 A-32절](#sec-a-32) · [개정 요약](#rev76) |
| v8.0 | 누르면 바뀌는 화면, 배경으로 만드는 모양 틀, 컨셉과 말투 | [부록 A-33절](#sec-a-33) ~ [부록 A-36절](#sec-a-36) · [개정 요약](#revsup) |


<a id="sec-cha"></a>
### 검증과 개정 절차 · Verification and Patch Protocol

This section governs changes to this guide, not normal post authoring.

<a id="sec-a-1"></a>
#### 부록 A-1. 검증에 필요한 원자료 · Ground Truth

A verified claim traces to a specific source:

- an Arca post confirmed after save/reload;
- an HTML sample explicitly identified as passing the relevant stage of the target environment.

Keep raw paths and source URLs in a private test log. Publish only an evidence ID, source type, relevant conditions, observations and limits. If a field is unavailable, mark it unknown. Without direct evidence, use `pattern-derived` or `experimental`.

Every specific `Status: verified` label MUST include an evidence ID such as `[EV-ARCA-ALLOW-001]`. A version number, inherited wording, or a successful chat preview is not an evidence ID.

#### 부록 A-2. 원자료의 구조와 값 보존 · Source Fidelity

When extracting a verified pattern:

- preserve tag identity unless a change is explained;
- preserve sanitizer-relevant attributes on the element where they were verified;
- preserve `&nbsp;`, explicit zero values, and empty-slot exceptions;
- genericize content values only when the change is documented;
- do not move a verified cell border to an inner wrapper without re-verification.

Reformat only whitespace that cannot affect the result. Preserve spaces between inline elements, `pre` content and every significant character in a copy target.

#### 부록 A-3. 추론과 검증 결과의 구분 · No Inference Promotion

Verification of one feature does not verify a family of similar features. Keep claims as narrow as the evidence.

Examples:

- two inset shadows working verifies that exact multi-inset use, not arbitrary layer counts;
- a linear gradient working does not verify conic gradients;
- a pushpin `div` surviving does not verify an empty `span` replacement;
- desktop survival does not prove mobile readability.

#### 부록 A-4. 개정 순서 · Patch Workflow

1. cite the verified source or assign a non-verified status;
2. extract the smallest reusable pattern;
3. compare tags, attributes, and placeholder content with the source;
4. run Chapter 12 mechanical checks on new live examples;
5. verify cross-references and code-fence balance;
6. update the changelog without broadening claims;
7. preserve previous version files.

<a id="sec-a-5"></a>
#### 부록 A-5. 근거 기록 양식과 사례 · Evidence Record

Use this compact format for future verified additions:

```text
Pattern:
Status:
Source type and public evidence ID (no raw path or private link)
Observed environment:
Theme/device:
Observation period, if known
Exact feature proven:
Known limits:
```

**기존 근거 색인** · 아래는 이전 판의 관찰 범위다. 원문 경로, 게시글 식별자와 개인별 작업 이력은 제외했다. 당시 기록을 이번 판의 재시험으로 해석하지 않는다.

```text
ID: EV-ARCA-IMG-006
Pattern: Arca editor normal-mode paste rewrites img inline style
Status: verified for the exact rewrite below
Source: comparison of a normal-mode image paste and the resulting editor HTML.
Observed environment: normal editor view followed by HTML view. A narrow screen showed horizontal overflow.
Theme/device: not recorded (overflow seen on a narrow screen)
Exact feature proven: pasted style="display:block;width:100%;max-width:688px;height:auto;margin:0 auto;border:0;" became style="max-width: 688px; border: 0px;" with class="fr-fic fr-dii" and an ac.arca.live signed src; width, height, display and margin were removed, so the image rendered at its natural width and overflowed. In the same paste, background-color:rgba(0,0,0,0.004) on text elements and the child-span CTA structure were kept, and <a> lost its inline style
Known limits: that max-width:100% survives is inferred from max-width (px) surviving, not yet observed after save/reload; the table-cell growth cause is pattern-derived
```

**후속 관찰** · 바로 위 기록은 일반 모드에서 붙여넣은 한 사례다. 이후 HTML 모드에서 넣은 사진의 `max-width:100%`는 재편집본에서도 확인됐다. [청사진 D2](#sec-a-30)는 실제 폭도 240px 틀 안에 제한됐다.

```text
ID: EV-ARCA-ZWJ-005
Pattern: ZWJ emoji sequence in post HTML blocks registration
Status: verified for the exact case below
Source: a failed submission and a successful retry after replacing a joined emoji.
Observed environment: Arca post registration (write → submit); exact error text not recorded
Theme/device: not recorded
Exact feature proven: a sequence containing U+1F9D1, U+200D and U+1F3EB occurred in the title and displayed text. The submission succeeded after replacement.
Known limits: only this ZWJ sequence was observed; single-code-point emoji (🎮, 💘) and &#9888; in the same post were not implicated. The ban covers every U+200D by caution, not by separate evidence for each sequence.
```

```text
ID: EV-ARCA-DARK-004
Pattern: dark-theme text-color stripping in the Arca article script
Status: verified for the archived web behavior. The background adjustment alone is deprecated for cross-client use [AR72-01, AR72-02, AR72-03].
Source: archived site article script, including the text contrast and background checks.
Observed environment: Arca article view, dark theme; exact device not recorded
Theme/device: dark theme (`#222` page); the black theme uses `#000`
Exact feature proven: for each element, a transparent computed background-color, or one with contrast above 6 against the page (which is then reset to `initial`), makes the element a candidate; a candidate whose text contrast against the page is below 3 has its inline `color` removed. Gradient backgrounds compute as transparent.
Known limits: the local replica found 32 stripped colors before adjustment and 0 after [EV-VIEW-008]. Later evidence shows the declaration in returned HTML, with unreadable text in app dark mode. See Sections A-20–A-22.
```

```text
ID: EV-ARCA-TABLE-003
Pattern: layout table wrapping a single-column card stack with the table-level border omitted
Status: verified for the visible border in the recorded mobile view.
Source: mobile reading view compared with the table markup.

Observed environment: mobile Chrome, rendered post.
Theme/device: light theme; mobile Chrome; exact device model not recorded
Exact feature proven: declaring `border-collapse:separate` with `border-spacing` and
  per-cell borders, while omitting `border:0` on the table and leaving `tr` unstyled,
  leaves unintended editor-owned lines outside otherwise correctly rendered cells
Known limits: the replacement sibling-`div` stack was rendered locally at 1100/412/360/320px
  without leaks but has not yet been pasted, saved, and reloaded in Arca, so the
  replacement structure stays pattern-derived; only the leak itself is verified
```

```text
ID: EV-ARCA-CTA-002
Pattern: anchor-child CTA label color and unintended layout-table borders
Status: verified for the observed border and child label color.
Source: mobile reading views compared with the corresponding link and table markup.
Observed environment: mobile Chrome, rendered post.
Theme/device: light theme; mobile Chrome; exact device model not recorded
Exact feature proven: host link color can replace CTA text styled only at anchor level; a child span with its own color preserves the intended white/purple labels; a table-based two-CTA row can expose unintended outer table/cell lines even when the inner button surfaces render correctly
Known limits: save/reload sequence was not separately recorded; the final table-free two-CTA pair was locally rendered but has not yet been observed in Arca, so the complete replacement composition remains pattern-derived
```

```text
ID: EV-ARCA-ALLOW-001
Pattern: individual HTML and CSS constructs in an archived editor test.
Status: verified for the exact saved declarations in the reference sample.
Source: archive of allowed-style examples with saved markup.
Observed environment: identified by the source as Arca/Froala save-reload testing
Theme/device: not recorded in the available metadata
Exact feature proven: display:inline-block; display:inline-flex; linear-gradient(); radial-gradient(); rgba(); multi text-shadow; multi/inset/ring box-shadow; border-image; border-radius; details/summary without list-style:none; ruby/rt; styled blockquote inner wrapper; non-empty &nbsp; decoration; table tags with inline styles
Known limits: header says 3 verification passes while footer says 2; calc(), clamp(), and CSS var() appear only in explanatory text, not saved live style declarations; no exact proof for empty screenshot-cell height, display:table/table-cell, float:right, border-spacing, or a complete anchor/material composition
```

```text
ID: EV-ARCA-641-MAT-001
Pattern: material recipes recorded as field-verified in guide v6.4.1 Section 7-1 (parchment, terminal, velvet, cork board, cream paper, pushpin) with the exact CSS values reproduced in Section 10-1-8
Status: inherited record — treated as pattern-derived with verified lineage, not as fresh verification
Source: v6.4.1 guide, material status table and patch case studies.
Observed environment: real post as recorded in v6.4.1. Original post omitted.
Theme/device: not recorded
Exact feature proven: the specific gradient + border + multi-inset box-shadow value sets listed per material in v6.4.1
Known limits: historical record only. The complete recipes need separate save and reload evidence.
```

```text
ID: EV-VIEW-009
Pattern: every html code block in guide v6.9, with tokens filled by a light and a dark sample palette
Status: viewer-pass (Section 6-6); not Arca save/reload
Source: local Chromium rendering of 56 template examples with Korean fonts and the required wrapper surfaces.
Observed environment: viewport 900px and 360px; dark replica = the archived EV-ARCA-DARK-004 algorithm run over the rendered DOM on a #222 page
Theme/device: light and dark replica; desktop and narrow widths
Exact feature proven: local checks of 56 blocks with two palettes at two widths found no narrow-screen overflow, lost colors or erased surfaces in the simulated theme.
Known limits: no editor round trip. The simulated theme may differ from the live site. See Sections A-7 and A-17 for later gradient observations.
```

```text
ID: EV-VIEW-008
Pattern: every html code block in guide v6.8, with tokens filled by a light and a dark sample palette
Status: viewer-pass (Section 6-6); not Arca save/reload
Source: local Chromium rendering of 43 examples with Korean font fallbacks.
Observed environment: viewport 900px and 360px; dark replica = the archived EV-ARCA-DARK-004 algorithm run over the rendered DOM on a #222 page
Theme/device: light and dark replica; desktop and narrow widths
Exact feature proven: no horizontal overflow at 360px or loss of inline colors or surfaces in the local theme test.
Known limits: no editor round trip. The recorded outcome applies to the v6.8 samples.
```

```text
ID: EV-ARCA-BGURL-010 
Pattern: background:url() with an Arca-hosted image address
Status: verified for the exact use below
Source: saved markup for a cover using a same-post image with a zero-size retained source, and a second example with four background sections.
Observed environment: rendered page in mobile Chrome.
Theme/device: not recorded
Exact feature proven: a div's background:url() with an ac.arca.live address renders as a cover background under an inner linear-gradient overlay
Known limits: other hosts not tested; behaviour after the signed address expires not observed
```

```text
ID: EV-ARCA-TABLEW-011 
Pattern: display:table hero containing an image wider than the viewport
Status: verified only for the failure
Source: mobile view with the right side of the header cut off.
Observed environment: rendered Arca page in mobile Chrome
Exact feature proven: a display:table wrapper holding a 700px-wide image (img max-width:100% in an inline-block span) rendered wider than the screen although the source declared table-layout:fixed
Known limits: whether table-layout was stripped or ignored was not inspected; the plain-block replacement rendered correctly but its saved HTML was not read back
```

```text
ID: EV-ARCA-RADIUS-012 
Pattern: large per-corner border-radius on background blocks, with negative margin-top overlap
Status: verified for the reported appearance with the specified radii and overlap.
Source: mobile display of an arched cover and an elliptical overlay with negative top margin.
Observed environment: rendered Arca page in mobile Chrome
Exact feature proven: these radii clip a background:url() block and its gradient overlay; a following block with negative margin-top and its own background overlaps the block above
Known limits: desktop render not separately reported; saved HTML not read back
```

```text
ID: EV-VIEW-013 
Pattern: Section 11-1-5-3 wrapper, Section 11-6-3 two-up, Section 11-6-4 seam fades
Status: viewer-pass; not Arca save/reload
Source: local Chromium render at 900px and 360px
Exact feature proven: no horizontal overflow at 360px; the two-up stacks at 360px; no visible seam between sections
Known limits: the Arca page showed the same layout, but these patterns were not isolated there
```

The historical reference [EV-ARCA-ALLOW-001] gives inconsistent test counts. Only the exact declarations form part of the evidence here.

---

<a id="sec-a-6"></a>
#### 부록 A-6. v7.0 변경 기록 및 실험 범위

- v6.9 증보판을 바탕으로 기존 HTML 예제와 근거 기록을 보존했다. 6-7절과 첫 화면의 조건을 통일하고, 보이는 이미지와 배경용 원본의 검사 기준을 분리했다.
- 6-8절에 노트 선택 실패 관찰을 기록하고 11-1-8절에 일반 텍스트 예제를 추가했다. 12-4-1절은 저장과 재편집 단계를 분리한다.
- 6-9절과 10-1-9절에 한글 어절 단위 줄바꿈 사례를 기록했다. 기존 11-6절과 10-1-7-1절에서 검증한 범위는 그대로 둔다.
- 11-7–11-12절과 10-2-2절에 이미지 없는 디자인, 접기, 반응형 배치, 표 병합, 좌표·색·조합형 장치와 통합 예제를 정리했다. 부록 A-7–A-14절은 2–9차 기록이다. 6-2절의 표 태그 목록에서 `tfoot`을 제외했다(부록 A-11절).

**첫 게시 화면 관찰 [AR70-01]** · 밝은 테마의 화면과 시험 원문을 대조했다. 사용 브라우저, 배율, 새로고침 여부와 재편집 HTML은 미확인이다. 화면만으로 편집기의 삭제 규칙을 확정하지 않는다.

| 항목 | 캡처에서 읽을 수 있는 결과 | 적용 범위 |
|---|---|---|
| 01 노트 | `<br>`를 쓴 세 줄은 분리돼 표시됨 | 선택된 영역과 복사 결과는 보이지 않음 |
| 02 접기 | 세 항목 모두 닫힌 상태 | 최초 상태, 클릭 이력 및 그룹 동작 미확인 |
| 03 한글 | 기본은 두 줄, 어절 유지 예시는 세 줄 | 6-9절의 한글 예시만 해당 |
| 04 공백 | ‘밤 책방 고양이’가 한 줄로 표시됨. 긴 영문은 두 줄 | 원문 공백이 어느 단계에서 변했는지는 미확인 |
| 05 계산 | 기준·calc·clamp는 같은 길이, var는 약 절반 | 같은 부모 너비에서만 비교 |
| 06 두 칸 | 두 서가가 나란히 표시됨 | 좁은 화면에서의 배치는 로컬에서만 확인 |
| 07 테마 | 밝은 배경에서 두 문장 모두 읽힘 | 다크 테마의 보호 효과는 미확인 |
| 08 목록 | `ol start="4"`와 두 번째 `li value="8"`에 기대한 4·8·9 대신 1·2·3으로 표시됨 | 번호 자체가 중요한 단계라면 11-1-4절처럼 번호를 본문에 명시한다 |

---

#### 부록 A-7. 재편집 HTML에 남는 서식 [AR70-02]

**비교 범위** · 실험 02 원문과 재편집 HTML에서 A01–H08을 대조했다. 양쪽에 모든 번호가 한 번씩 존재했다. 검사한 조건이 같은 항목은 41개, 하나 이상 빠진 항목은 23개다. 들여쓰기와 동등한 문자 참조는 일반 본문에서 구분하지 않았다. 공백 시험은 원문 공백까지 대조했다.

**판정 한계** · 이 기록은 코드가 남았는지에 대한 근거다. 브라우저 표시나 클릭 성공은 별도 확인이 필요하다. 편집기 입력, 서버 저장, 재편집 중 어디에서 변했는지는 확인되지 않았다. 한 값의 결과를 다른 태그나 속성 전체에 확대하지 않는다.

| 항목 | 재편집 HTML에 남은 예 | 빠진 예와 작성 요령 |
|---|---|---|
| A 노트 | `p`, `br`, `pre`의 원문 공백과 개행, `&nbsp;` | A03–05의 `white-space`, A07의 `user-select`, A08의 `contenteditable`이 사라졌다. A03·04의 일반 div는 개행이 한 칸으로 합쳐졌다. 복사용 들여쓰기는 A05처럼 `pre`로 분리한다 |
| B 줄바꿈 | `word-break`의 `normal`·`keep-all`·`break-all`, `text-wrap`의 `balance`·`pretty` | B05–07의 `overflow-wrap`은 `normal`·`anywhere`·`break-word` 모두 사라졌다. 긴 단어에는 B08을 별도 시험한다 |
| C 글자 | 물결 밑줄, `text-emphasis:filled dot`, `text-indent`, `font-variant-numeric:tabular-nums`, `word-spacing`, 글자 크기 `clamp()` | C02·03에서 u 태그는 남았으나 `text-underline-offset`, `text-decoration-thickness`는 사라졌다 |
| D 계산 | 너비의 `calc()`, `clamp()` 두 식, `min()`, `max()`, 대체값이 있는 `var()` 참조 | D07의 `--arca70-size:50%` 선언만 사라졌다. 참조가 남아도 변수 전달을 기대하지 않는다 |
| E 배치 | `box-sizing:border-box`, `aspect-ratio:3 / 1`, `width:fit-content`, `display:inline-flex`, 이 묶음의 `column-gap:18px` | E06–08의 `margin-inline:auto`, `column-count:2`, 실제 table의 `table-layout:fixed`가 사라졌다. E05는 `gap` 단축형이나 `display:flex`에 대한 근거가 아니다 |
| F 장식 | 반복 선형 그라데이션, 방사형 무늬, 배경 크기, 이중 배경, 안쪽 그림자, 타원 모서리, 그라데이션 테두리, 글자 그림자 | F01–08의 검사 선언은 모두 남았다. 다른 조합이나 테마의 표시 결과는 미확인이다 |
| G 접기·목록 | `details`, `summary`, summary의 `list-style:none`, `ol`, `li` | G01·02의 `name`과 G01의 `open`, G04–08의 `start`, `value`, `reversed`, `type`, `list-style-type`이 사라졌다. 중요한 번호는 본문에 쓴다 |
| H 문서 | `ruby`와 `rt`, time의 `datetime`, 인용문 안쪽 div의 왼쪽 테두리, 시험한 글자색·바탕색 | H01의 span `title`과 H04의 blockquote 자체 테두리는 사라졌다. H05처럼 안쪽 div에 적용한다. HTML 색상 보존만으로 다크 테마를 보장하지 않는다 |

---

#### 부록 A-8. 디자인 실험의 재편집 결과 [AR70-03]

**판정** · 원문과 재편집 HTML의 64개 검사 조건 중 61개가 일치했다. A–F의 디자인 검사 48개와 G의 글자·색상 검사 8개가 모두 남았다. H는 8개 중 5개가 일치했다. 전체 태그 109개의 순서와 중첩은 같았다. 비교 대상은 해당 코드의 보존 여부다.

- **H05–07 누락** · `background-blend-mode:multiply`, `padding-inline:22px`, `border-inline-start:6px solid #BB6688`이 사라졌다. 배경 두 겹은 그대로 남았다. 혼합이 필요한 색은 미리 정하고 좌우 여백은 `padding:0 22px`, 왼쪽 선은 `border-left` 등으로 지정하는 방식을 권장한다.
- **H01–04 유지** · `background-clip:content-box`, `background-origin:content-box`, `background-repeat:no-repeat`, `background-position:95% 50%`가 남았다. 글자에 배경을 입히는 `background-clip:text`의 근거로 사용하지 않는다.
- **간격** · H08의 `display:inline-flex;gap:14px`가 남았다. B의 `column-gap:14px;align-items:baseline`도 남았다. 이후의 반응형 행과 간격 비교 결과는 부록 A-10절에 기록했다. `display:flex` 또는 grid로 확대하지 않는다.
- **글자와 색** · G의 `font-size-adjust`, 강조점과 위치, 음수 들여쓰기, 이중 밑줄, `color-mix()`, `oklch()`, `in oklab` 그라데이션 표기가 남았다. 브라우저와 테마에 따른 색상 및 글꼴 동작은 별도 확인한다.
- **공백이 바꾸는 배치** · E의 두 inline-block 사이에 재편집본의 개행과 들여쓰기가 생겼다. 로컬 Edge에서 창 폭 435px일 때 한 줄이던 배치가 두 줄이 됐다. 이 공백만 없앤 사본은 다시 한 줄이 됐다. 900px에서는 두 칸 사이에 약 5.6px가 생겼고, 360px에서는 모두 두 줄이었다. 이 수치는 시험한 글꼴과 여백에만 해당한다.

**범위** · 실제 게시 화면과 변환 단계는 미확인이다.

---

#### 부록 A-9. 달빛 우체국 재편집 결과 [AR70-04]

**검사 조건** · 지정한 64개 중 57개가 일치했고 7개가 달랐다. A–D와 G는 각 8개, E는 6개, F는 4개, H는 7개가 일치했다. 전체 태그 124개의 종류·순서·중첩도 비교했다. 검사 항목 수와 누락된 개별 선언 수는 다르다.

- A–D의 달 표지, 이중 봉투, 독립 우표와 카메라 구조가 모두 남았다. C는 부록 A-8절의 간격 실험에 이어 `inline-flex` 안의 줄바꿈과 가운데 정렬이 함께 유지된 사례다. 일반 `display:flex`까지 적용 범위를 넓히지 않는다.
- E06·E07에서 전보의 글꼴과 테두리가 빠졌다. 전체 대조 시 `pre`의 인라인 스타일 7개가 모두 없어졌고, 세 줄의 공백과 개행은 동일했다.
- F02·F03·F06·F08에서 위아래 목적지의 `id` 두 개와 `title`, `tabindex`가 사라졌다. 두 앵커의 `text-decoration:none`도 빠졌지만 안쪽 `span`의 스타일은 남았다.
- G의 배경 반복 방식, 배경 경계, 테두리 이미지, 타원 무늬 등 8개 검사가 일치했다. H에서는 `text-decoration-skip-ink:none`만 누락됐다. 선언 보존만으로 글꼴별 시각 효과를 판단하지 않는다.

**로컬 동작** · 재편집본에서 접기 10개를 열고 닫았다. 창 너비 360px에서는 우표가 두 장과 한 장으로, 900px에서는 세 장이 한 줄로 배치됐다. 실제 게시 화면의 클릭 동작과 필터링 단계는 미확인이다.

---

#### 부록 A-10. 해저 순환선 · 반응형 배치 실험 [AR70-05]

**재편집 HTML 대조** · 12개 묶음에서 각각 12개 조건, 총 144개가 일치했다. 서로 다른 CSS 속성 21개를 여러 위치에서 검사했다. 전체 HTML도 별도로 파싱해 요소 237개의 순서·중첩·속성과 공백만 있는 노드를 제외한 본문이 같음을 확인했다. HTML 소스의 들여쓰기와 문자 참조 표기는 다를 수 있다.

**남은 조합** · `display:inline-flex` 42곳과 `flex-wrap:wrap` 33곳이 유지됐다. 가로·세로 간격, 자식의 `flex` 단축형과 세로 정렬도 남았다. 이 사례에는 `display:flex`나 grid가 없다.

**로컬 재현** · Edge에서 원문과 재편집본의 접기 7개를 각각 연 뒤 본문을 240–820px까지 1px 단위로 바꿨다. 581개 너비에서 A–L의 줄별 개수, 폭, 위치 등 비교 대상으로 정한 측정값이 모두 일치했다. 문서 전체 가로 넘침은 없었고 H의 두 번째 영문은 의도대로 자기 칸을 넘었다.

| 비교 | 로컬 결과 | 판정 시 주의점 |
|---|---|---|
| A 표지와 창문 | 본문 515px에서 위아래, 516px에서 좌우 | 284px + 232px, 가로 간격 0 |
| B·C 카드 | 340px 안에서 마지막 카드가 고정형 124px, 확장형 340px | 같은 폭과 간격에서 마지막 줄의 차이를 본다 |
| D·L 한계 폭 | 10-2-2절의 두 간격 모두 경계 직전과 경계에서 첫 줄 개수 변화 | `max-width:100%` 때문에 400px 부모 안에서 531·532px 예시는 모두 400px로 제한됐다. 이 경우 해당 쌍은 판정 보류 |
| E 정렬 | 400px의 양끝 정렬은 첫 줄 간격 14px, 마지막 줄 152px | 지정 gap은 최소 간격이다. 정렬로 늘어난 여백을 구별한다 |
| F 부모 폭 | 800px에서 자동 폭은 212px, 전체 폭은 800px | 같은 두 자식과 같은 간격으로 비교 |
| G 박스 크기 | 260px에서 border-box 두 칸, content-box 한 칸씩 | 좌우 패딩 각 8px, 테두리 각 1px일 때 후자의 한 장은 142px |
| H 긴 문자열 | 자동 최소 폭은 다음 줄로 밀림. 0으로 줄이면 영문이 넘침. 단어 중간 줄바꿈을 더하자 넘침 해소 | 두 번째 줄의 넘침은 비교용 실패 사례로만 사용 |
| I·J·K 조합 | 각각 342px, 380px, 418px부터 한 줄 | 배지, 같은 높이의 설명, 접기 순서다. K는 두 표를 펼친 상태도 확인한다 |

**실제 게시 화면** · 아직 확인하지 않았다. B의 줄별 카드 수와 D의 395px·396px 비교를 우선한다. 화면의 가용 폭이 396px 미만이면 두 예시가 같은 폭으로 줄어들 수 있으므로 그 쌍은 판정 보류한다.

---

#### 부록 A-11. 한밤의 나비 온실 · 디자인과 기능 [AR70-06]

**100개 검사 조건 중 29개 일치, 71개 차이, 판정 보류 0개.** 같은 속성을 다른 위치에서 검사하기도 했다. E는 요소 세 개가 사라져 딸린 조건 23개가 함께 달라졌다. 이 비율을 기능 지원율로 쓰지 않는다.

| 구역 | 일치/검사 | 재편집 HTML과 로컬 관찰 |
|---|---:|---|
| A 입장권 | 4/5 | `figure`, `figcaption`, 둥근 모서리는 남았다. `corner-shape:scoop`은 사라졌다. |
| B 원형 흐름 | 2/6 | `float`과 `clear`는 남았다. `flow-root`, `shape-outside`, `shape-margin`은 사라져 두 예시 모두 사각 여백이 됐다. |
| C 형광펜 | 4/4 | `box-decoration-break:slice`와 `clone` 모두 보존됐다. 로컬에서 각각 세 줄로 표시됐다. 11-9절 참고. |
| D 카드 기준 크기 | 4/8 | `cqi`와 `cqw`를 쓴 값은 남고 `container-type`과 `container-name`은 사라졌다. 카드 폭에 맞춘 비율이 깨졌다. |
| E 게이지 | 0/23 | `meter` 두 개와 `progress` 한 개가 사라지고 안쪽의 대체 문구가 노출됐다. 수치 자체를 본문에 쓴다. |
| F 검색으로 열기 | 0/2 | `hidden="until-found"`와 일반 `hidden` 모두 사라졌다. 로컬에서는 검색 전부터 두 문구가 보였다. 접으려면 11-8절 참고. |
| G 표 | 2/12 | `th`의 `rowspan`과 `colspan`은 유지됐다. `caption`, `colgroup`, `col`, `scope`, `empty-cells`는 없고 합계 행은 두 번째 `tbody` 안에 있다. |
| H 밝기 | 4/6 | 전경·배경의 `light-dark()` 값은 남고 `color-scheme`은 사라졌다. 로컬에서는 두 띠 모두 밝았다. 사이트 테마 연동은 확인 불가. |
| I 한글 번호 | 0/8 | 네 `ol`의 인라인 스타일이 사라지고 모두 아라비아 숫자로 표시됐다. 고정된 한글 기호는 직접 적는다. |
| J 표본 라벨 | 6/15 | `del`의 날짜는 남고 `ins`의 날짜는 사라졌다. `ruby`, `rt`, `rp`, `sup`, `sub`는 남았다. 발음 위치·정렬과 시험한 언어·번역·접근성 속성은 사라졌다. |
| K 다단 조판 | 3/11 | `column-gap`과 `break-inside`는 남았다. 단 너비·개수·구분선·제목 걸침 지정이 사라져 두 예시 모두 한 단이 됐다. |

**값이 남아도 기준이 달라지는 예** · 800px 로컬 화면에서 D의 두 카드 폭은 200·400px였다. 원문의 글자 크기는 16·32px, 막대 폭은 100·200px였다. 재편집본은 글자가 모두 40px, 막대가 200·400px가 됐다. 카드 절반을 채우려면 이 예시의 `50cqw` 대신 `width:50%`를 우선 고려한다. 반응형 카드 행은 10-2-2절 참고.

**확인 범위** · 재편집본을 원문과 대조하고 오프라인 Edge에서 360·800px로 열었다. 실제 게시 화면과 변경 단계는 미확인이다.

---

#### 부록 A-12. 한밤의 천문대 · 조합 실험 [AR70-07]

**178개 조건 일치 · 차이 0개 · 보류 0개.** 2–6차 재편집본에 등장한 태그 9종과 CSS 속성명 47종을 조합했다. 7차 원문과 재편집본의 시작 태그 295개와 각 속성이 일치했다. 각 효과의 판정은 이번 조합에 한정한다.

| 구역 | 재사용할 조합 | 확인할 부분 |
|---|---|---|
| A·J | 아치형 손잡이와 고리 행성, 동심원 성반과 교차선 | 접기 전후 지평선 위치와 교점 확인 |
| B·E·F | 여덟 칸 선택기, 색상 해독, 겹치는 필름 | 11-10절에 구조와 치수 수록 |
| C | `flex:1 1 auto;min-width:0;max-width:100%`인 접기 안에 폭 360px, 최대 폭 100%인 상세도 배치 | 여러 장을 동시에 펼칠 수 있다. 이웃이 아래로 밀릴 공간을 둔다 |
| D | 줄바꿈을 켠 너비 100%의 inline-flex, 간격 8px, 자식 셋에 `flex:1 1 calc((460px - 100%) * 999);min-width:0;max-width:100%` | 본문 폭 459px에서 세 줄, 460px에서 한 줄이었다. 소수점 폭이나 다른 개수까지 같은 전환을 보장하지 않는다 |
| G·M | `td`의 행·열 병합과 독립 접기 | 표 안쪽의 접기가 열리면 다른 셀의 높이도 달라진다 |
| H | 정답 접기 안에 다음 선택지를 중첩 | 동시에 여러 답을 열 수 있다. 순서 안내용으로 쓴다 |
| I·K·L | 줄마다 반복되는 스펙트럼, 안쪽 그림자로 만든 달, 서로 다른 간격의 줄무늬 | 글꼴·배율에 따라 줄 수와 간섭무늬가 변할 수 있다 |
| N | 사각형 한 개에 여러 `box-shadow`를 지정해 선체를 그리고, 접기 본문에는 불꽃을 따로 그림 | 각 그림이 차지하는 높이를 따로 확보한다 |

**로컬 재현** · Edge에서 재편집본의 26개 접기를 360px와 800px에서 각각 열고 닫았다. 원문과 재편집본은 전체 개방·폐쇄 시 각 요소의 배치가 일치했다. 16개 본문 폭에서 B의 화살표와 F의 필름을 각각 여덟 조합으로 검사했다. 실제 게시 화면과 앱, 다크 테마는 미확인이다.

---

#### 부록 A-13. 안개항의 마지막 배 · 상호작용 실험 [AR70-08]

**211개 조건 일치 · 차이 0개 · 판정 보류 0개.** 재편집본의 시작 태그 401개와 해당 속성, 종료 태그 순서가 원문과 일치했다. 문자 참조를 풀고 형식용 공백을 제외한 텍스트도 일치했다. 여러 위치에서 같은 속성을 검사하므로 211은 검사 조건 수다.

**핵심 장치** · 항해판·표결·논리 표시·조합 금고·슬라이드·잔여석은 11-11절에 치수와 원리를 정리했다. 다른 응용은 아래와 같다.

| 구역 | 구성과 관찰 기준 |
|---|---|
| A·L·N | 중첩하거나 나란히 둔 접기다. 바깥을 다시 열었을 때 안쪽 선택이 남는지 확인한다. 새로고침을 넘는 저장은 기대하지 않는다 |
| D | 양쪽 수조 사이에 금색 구슬을 둔다. 한쪽만 열면 반대쪽으로 17px 이동하고, 양쪽을 같은 상태로 두면 중앙에 온다 |
| G | 두 송신 상태를 따로 두고 44px씩 움직여 수신창에 한 채널만 보이게 한다. 실제 통신 기능은 없다 |
| H·M | H는 간격 10·11px의 빗살을 조금씩 어긋나게 한다. M은 9·23px 이동량을 합쳐 32px 떨어진 두 점군을 맞춘다 |
| J·K | J는 세 행에 걸친 셀 바닥에 추를 두고 화물 행의 높이를 바꾼다. K는 승선권 세 칸의 문구를 독립적으로 덮어쓴다 |
| O·Q | O는 옆 칸이 커지면 중앙 창이 좁아진다. Q는 밤 풍경과 점등을 독립 조작하되 빛과 반사는 함께 그린다 |

**확인 범위** · 오프라인 Edge에서 재편집본의 손잡이 52개를 320px와 800px에서 각각 열고 닫았다. 13개 본문 폭에서 주요 12개 구역의 조합을 대조했다. 새 탭에서 360px와 800px로 촬영한 초기·전체 개방·재폐쇄 화면은 원문과 일치했다. 실제 사이트의 게시 화면, 휴대폰 앱과 다크 테마는 미확인이다.

---

<a id="sec-a-14"></a>
#### 부록 A-14. 막차의 분실물 보관소 · 실전 통합 [AR70-09]

**재편집 HTML** · 시작·끝 표식이 있는 원문과 재편집본을 대조했다. 비교한 184개 조건이 모두 일치했다. 차이 0건, 확인 필요 0건이다. 조건 수는 속성 종류 수가 아니다. 별도 파싱에서도 시작 태그 250개의 순서·속성, 닫는 태그 순서, 내용이 있는 텍스트 239개의 위치와 내용이 일치했다. 문자 참조를 해석하고 들여쓰기와 양끝의 일반 공백·탭·개행을 정리한 비교다. 원시 바이트와 복사된 문장의 공백까지 같다는 뜻은 아니다.

| 구역 | 일치 | 무엇을 함께 넣었나 |
|---|---:|---|
| A 표지 | 22/22 | 그라데이션·그림자 열차와 인계장 |
| B 근무자 | 30/30 | 접기 3개가 들어간 반응형 카드 행 |
| C 접수표 | 22/22 | 병합 표와 두 색의 좌표 |
| D 선반 | 29/29 | 가로·세로 각 두 손잡이로 16칸 선택 |
| E 필름 | 18/18 | 두 셔터로 네 그림 선택 |
| F 보관증 | 38/38 | 네 열쇠와 한 줄 결과 창 |
| G 노트 | 18/18 | 역할별로 분리한 일반 문단 |
| H 방송 | 7/7 | 닫힌 후일담 |

**오프라인 Edge 재현** · 화면 폭 320·800px에서 재편집본의 손잡이 25개를 각각 열고 역순으로 닫았다. 별도로 본문 폭 248·256·280·304·320·344·360·390·420·468·540·620·680px에서 원문과 재편집본의 닫힌 상태와 전체 개방 상태에 가로 넘침이 없었다. 검사한 폭 중 390px 이하에서 카드는 세 줄, 420·468·540px에서 두 줄, 620·680px에서 한 줄이었다. 중간 폭의 정확한 전환점은 측정하지 않았다.

- 좌표 16개는 해당 칸의 중심과 맞았다. 셔터 이동량은 0·3·6·9px였다. 열쇠 16조합 중 합이 7과 11인 경우에 각각 첫차와 막차 문구가 나타났다.
- 360·800px에서 역할 노트 두 문단을 각각 세 번 빠르게 클릭했다. 본문과 끝 개행 하나가 선택됐고 제목과 안내는 빠졌다. 클립보드에 복사한 뒤 다른 앱에 붙인 결과는 미확인이다.
- 360·800px의 초기·막차·첫차·전체 개방을 다시 촬영해 비교했다. 구역 위치와 높이는 모두 일치했다. 8쌍 중 5쌍의 화면이 일치했고 3쌍에서 F 보관증 부분만 9–14픽셀이 달랐다. 같은 원문을 다시 찍어도 소수의 픽셀이 달라진 경우가 있었다. 원인은 확인 불가다.

**적용 한계** · 재편집 후에도 여러 장치의 조합을 재현한 사례다. 9차의 실제 게시 화면·모바일 앱·다크 테마는 미확인이다. 11-12절의 축약 예제는 별개다. 저장 전후를 확인할 때 12-4-1절을 따른다.

비교 도구와 검수 전용 조작 버튼은 게시용 HTML에서 제외한다.

---

<a id="sec-a-15"></a>
#### 부록 A-15. 사이트 클래스 56종과 태그별 보존 [AR71-01]

**검사 방법** · 원문과 재편집 HTML에서 시작 태그 순서와 클래스 속성을 대조했다. 후보 수는 중복을 뺀 이름 수, 요소 수는 `class` 속성을 가진 태그 수다. 아래 표는 두 시험을 함께 읽기 위한 색인이다.

| 검사 | 원문 | 재편집본 | 해석 |
|---|---:|---:|---|
| 시작 태그 | 147 | 147 | 태그 순서는 같았다 |
| 클래스가 있는 `span` | 35 | 35 | 이 표본의 클래스가 남았다 |
| 클래스가 있는 `div` | 21 | 0 | 요소는 남고 클래스가 사라졌다 |
| 클래스가 있는 `table` | 1 | 0 | 클래스가 사라졌다 |
| 지정한 후보 이름 | 56 | 36 | 사라진 20종은 부록 A-16절에서 재시험했다 |

**후보별 기록** · 아래 두 열의 합은 56종이다. 보조 클래스는 후보 수에 포함하지 않았다. 같은 이름을 여러 곳에 쓴 경우 남은 위치가 하나라도 있으면 첫 열로 센다.

| 용도 | 1차에 이름 보존 · 36종 | 1차 누락 후 2차에 이름 보존 · 20종 |
|---|---|---|
| 선택 | `user-select-all`, `user-select-auto`, `user-select-none` | — |
| 회전·맥동·로딩 | `spinner-border`, `spinner-border-sm`, `spinner-grow`, `spinner-grow-sm`, `placeholder`, `placeholder-glow`, `placeholder-wave` | — |
| 진행 표시 | `progress-bar-animated` | `progress`, `progress-bar`, `progress-bar-striped` |
| 흔들림과 페이드 | `headShake`, `alreadyVoted`, `fadeIn`, `fadeInLeft`, `fadeInRight`, `fadeOutLeft`, `fadeOutRight` | — |
| 글자·아이콘 | `blur`, `rainbow`, `icon-link`, `icon-link-hover`, `bi-copy`, `bi-clipboard` | — |
| 표·편집기 서식 | `fr-class-code`, `fr-class-highlighted`, `fr-class-transparency` | `table`, `table-hover` |
| 방향·격자 | — | `d-flex`, `d-grid`, `flex-column`, `flex-md-row` |
| 비율 | — | `ratio`, `ratio-1x1`, `ratio-4x3`, `ratio-16x9`, `ratio-21x9` |
| 스크롤·생략 | — | `overflow-auto`, `overflow-x-auto`, `overflow-y-auto`, `sticky-top`, `text-truncate` |
| 위치·입력 | `position-absolute`, `position-fixed`, `bottom-0`, `top-0`, `end-0`, `start-50`, `translate-middle-x`, `pe-none`, `z-3` | `position-relative` |

**동작 범위** · A의 여러 줄 선택은 실제 사용 보고가 있다. 고리 회전과 D에서 `progress-bar-animated`에 `headShake` 또는 `fadeIn` 등을 조합한 움직임이 관찰됐다. 단독 이름마다 같은 재생 시간이나 반복이 보장되지는 않는다. E의 흐림·색 변화는 필요한 조상의 클래스가 사라진 조건에서 실패했다. 모든 후보를 일괄 허용하거나 `bi-copy` 아이콘을 복사 기능으로 해석하지 않는다. `position-fixed`는 이름 보존 기록으로만 남긴다.

#### 부록 A-16. 누락된 클래스와 구조 의존 효과 [AR71-02]

누락된 20종을 `span`으로 옮겼다. 시작 태그 80개의 순서, 클래스가 있는 `span` 32개, 대상 20종과 보조 이름 21종이 재편집본에 남았다. 1·2차를 합치면 56종 모두 적어도 한 번 이름이 남았다. 개별 기능의 확인 범위는 아래와 같다.

| 구역 | 관찰 | 적용 기준 |
|---|---|---|
| C 진행 막대 | 움직이는 줄무늬 확인 | `progress` 부모 안에 `progress-bar progress-bar-striped`를 놓고 움직이는 쪽만 `progress-bar-animated` 추가 |
| E 흐림·색 변화 | 포인터를 올리면 흐림이 풀렸고, 색이 바뀌는 글자도 관찰 | 흐림은 11-14-4절 참고. 색 효과는 `article-list` → `list-table` → `vrow column` → `vrow-top` → `rainbow` 순서였다. 사이트의 상위 구조에 의존한다 |
| F 행 강조 | 목록 두 행은 포인터에 반응했다. 표 클래스만 붙인 `span`은 표 행 동작을 재현하지 못했다 | 목록은 `list-group` 안에 `list-group-item list-group-item-action`을 둔다. 관찰한 표 규칙은 `.table-hover > tbody > tr:hover > *`를 요구한다 |
| G 방향·격자 | 넓은 화면 배치와 이름 보존 확인 | 이 예제의 좁은 화면 전환은 미확인이다. 10-2-3절의 표시 분기와 구분한다 |
| H 비율 | 같은 너비에서 네 비율의 높이 차이 관찰 | 부모 `ratio`, 비율 이름, 직접 자식의 관계를 유지한다 |
| I 스크롤 | 고정 제목과 세로 창은 동작했다. 가로 창에서는 줄이 바뀌었다 | `overflow-x-auto`만으로 가로 이동을 보장하지 않는다. 말줄임과 가로 스크롤은 별도 검사한다 |
| J 모서리 | 부모 상자를 기준으로 별을 위·아래 모서리에 배치했다 | 부모 `position-relative`와 자식 `position-absolute`를 모두 확인한다 |

#### 부록 A-17. 복사 범위와 장면 조합 10종 [AR71-03]

**재편집 비교** · 시작 태그 178개의 순서와 `span` 57곳의 클래스 속성은 유지됐다. 인라인 `top` 12개와 `bottom` 2개가 사라졌다. 표지 4개, G의 날개 8개, J의 달·등대 2개에 해당한다. **원문 일치와 기능 성공을 따로 집계한다.**

| 장면 | 판정과 관찰 | 제작에 반영할 점 |
|---|---|---|
| A 두 번 읽히는 편지 | 배경 이동에 따라 읽히는 문장이 교대했다 | 양 끝의 배경과 색 대비를 확인한다 |
| B 거짓말하는 조서 | 화면과 평문의 두 이름 순서가 바뀌었다는 보고가 있었다 | 일반 복사용 문장은 문서 순서 유지. 11-13-3절 참고 |
| C 공중전화 | 좌우 세로 창을 따로 움직였다 | 중앙 띠가 입력을 가로막지 않게 한다 |
| D 종이달의 일식 | 펼치면 어두운 원이 밝은 원을 가로질렀다 | 회전축과 자식의 위치를 분리한다 |
| E 실종자 명부 | 얼굴에 포인터를 올리면 글자가 드러났다 | 작은 글자는 글꼴과 확대율의 영향을 받는다 |
| F 살아 있는 계약서 | 제목과 닫힌 조항은 빠지고 펼친 조항과 고정 문장만 복사됐다는 보고가 있었다 | 독립된 한 단계의 조합을 기본으로 삼는다 |
| G 영사기 | 스크롤에 따라 날개는 움직였지만 그림 위치가 어긋났다 | 직접 좌표를 쓰지 않는다. 4차 A에서 재시험했다 |
| H 평행세계 | 창 너비에 따른 인물 전환 확인 보고 | 화면 너비에 따른 표시와 평문을 4차 D에서 함께 시험했다 |
| I 지문 감식기 | 두 그림을 겹치면 SOS가 드러나고 떼면 사라졌다 | `box-shadow`와 음수 여백의 정렬을 확인한다 |
| J 기억의 수조 | 수면과 마지막 편지는 이동했으나 등대와 섬이 분리됐다 | 움직이는 면과 배경 위치를 각각 확인한다 |

표지의 등대도 섬에서 떨어져 보였다. 핵심 동작이 관찰되거나 보고된 여덟 장면과 위치 오류가 남은 두 장면으로 구분한다. 표지는 별도 장면 수에 넣지 않는다.

#### 부록 A-18. 좌표 보정·복사·합성 재시험 6종 [AR71-04]

**근거 범위** · 게시 화면 기록, 복사 결과에 대한 시험자 보고, 로컬 조작을 대조했다. 이번 회차는 재편집 HTML 사본이 없어 특정 속성의 보존이나 삭제를 단정하지 않는다.

| 장면 | 게시 화면 또는 복사 보고 | 제한과 권장 방식 |
|---|---|---|
| A 등대와 나비 | 등대가 섬에 붙었고 가로줄 날개가 스크롤에 반응했다 | 직접 좌표를 `top-0`·`bottom-0`과 여백으로 바꾼 사례다. 11-14-1절 참고 |
| B 여러 문단 | 일부와 전부 선택을 관찰했고 복사 성공이 보고됐다 | 로컬에서 1·4·6번 조합과 여섯 문단 전체가 각각 기대 평문과 일치했다. 이 결과를 최대 길이로 해석하지 않는다 |
| C 중첩 선택 | 접고 펼치는 동작과 선택 표시를 확인했다. 복사 성공 보고가 있었다 | 로컬에서는 서랍만 열어도 봉투 문장이 들어갔다. 날개까지 열고 봉투만 닫았을 때 두 안쪽 문장이 모두 들어간 경우도 있었다. **환경 의존 · 실험적** |
| D 창 너비별 입장권 | 좁은 창의 달빛 문구와 넓은 창의 햇빛 문구 전환 및 복사 성공 보고 | 로컬에서도 두 평문을 확인했다. 조건을 바꾼 뒤 기존 선택을 풀고 재선택한다 |
| E 반딧불 | 의도한 두 불빛의 회전과 발광을 확인할 수 없었고 가운데 날개가 선처럼 보였다 | 로컬의 회전·맥동 합성만으로 게시 성공을 판정할 수 없다. 단일 효과로 줄인다 |
| F 네 장면 | 씨앗·새싹·개화·귀환이 순서대로 겹치고 역방향 이동도 가능했다. 마지막 나비가 깨졌다 | 스크롤은 동작했고 그림은 부분 실패했다. 마지막 대사는 텍스트로 유지한다 |

**원인 후보** · E와 F의 그림이 공유한 `width:0;height:0` 부모, 관찰된 본문 CSS의 `max-width:100%`가 단서다. 해당 규칙을 빠뜨린 로컬 미리보기에서는 문제가 재현되지 않았다. 동일한 저장본에서 부모 폭만 바꿔 확인하기 전까지 원인은 가설로 둔다. 애니메이션 클래스 전반의 실패로 확대하지 않는다.

<a id="sec-a-19"></a>
#### 부록 A-19. v7.1 개정 요약과 배포 전 판단

| 구분 | v7.1의 기준 |
|---|---|
| 기본으로 사용 | 한 번 클릭해 선택한 뒤 직접 복사, 독립된 한 단계 옵션, 기본 문단과 접기 |
| 조건에 맞게 사용 | 창 너비별 표시·복사, 기준점과 여백을 조합한 위치 지정, 고정 제목과 세로 장면, 포인터 효과와 대체 경로 |
| 추가 검증 필요 | 중첩한 접기의 평문, 가로 스크롤, 여러 움직임을 합친 그림, 좁은 부모 안의 정밀 도형 |
| 일반 게시물에서 제외 | 자동 복사로 오해할 안내, 실제 표시와 다른 복사 명령, 화면을 가로막는 레이어, 숨김으로 보호하려는 정보 |

**이전 판과 달라진 절** · 04장과 06장은 직접 CSS와 사이트 클래스의 적용 범위를 분리했다. 11-1-8절·11-12절의 복사 예제와 11-5절의 근거 표시를 고쳤다. 11-13절·11-14절과 10-2-3절에 조합 예제를 추가했다. 12장의 점검표는 편집기 보존, 화면 표시, 실제 조작, 평문 결과를 따로 확인한다.

**공개 자료 점검** · 예제는 공개 가능한 가상 문구로 채운다. 로컬 경로, 계정·채널 식별자, 비공개 글 주소, 서명된 실제 주소, 화면 캡처와 기록 원본은 공개 문서에서 제외한다. 원본 보관과 공개 배포는 구분한다.

<a id="sec-a-20"></a>
#### 부록 A-20. 1차 · 밝은 바탕에서 글자가 사라지는 조건 [AR72-01]

**시험 범위** · 2026-12-25에 제공된 TEST 01–03의 입력 HTML, 재편집 HTML, Android 앱과 모바일 Chrome의 라이트·다크 게시 화면을 대조했다. 1차 27개, 2차 30개, 3차 22개로 총 79개 항목이다. 각 번호는 회차 안에서만 유효하다. 예를 들어 1차 A4는 흰 바탕만 둔 칸이고 3차 A4는 투명 글자와 그림자, 배경색 보정을 합친 칸이다.

**판독 기준** · 화면에서 읽히는지, 기준선과 글자의 색이 비슷한지, 두 칸이 같은 줄에 놓이는지 확인했다. 표의 색 이름은 육안 비교 결과다. 원래 CSS가 그대로 계산됐다는 뜻은 아니다. 각 회차의 앱·브라우저 버전, 모든 새로고침 시점, 실행 중인 DOM과 내부 변환 과정은 확인하지 못했다. PC 실제 게시 화면, iOS, 인쇄, 강제 색상은 이번 시험 범위 밖이다.

| 번호 | 바꾼 조건 | 앱 다크 | 모바일 웹 다크 |
|---|---|---|---|
| A1·A2 | 기본색 / 기본색 + 중성 회색 10% | 둘 다 읽힘 | 둘 다 읽힘 |
| A3 | 글자만 `#202020` | 밝은 글자로 보임 | 짙은 바탕에 섞여 거의 안 보임 |
| A4 | 흰 그라데이션, 글자색 상속 | 흰 칸에서 글자가 안 보임 | 흰 바탕에 옅은 회색 |
| A5·A6 | 짙은 글자 + 흰 단색 / 흰 그라데이션 | 두 칸 모두 글자가 안 보임 | 이 회차에서는 두 칸 모두 읽힘 |
| B1–B7 | 흰 그라데이션 아래 검정 배경을 생략하거나 알파를 순서대로 `0`, `0.004`, `0.01`, `0.05`, `0.1`, `1`로 지정 | B3을 포함해 모두 글자가 안 보임 | 모두 읽힘 |
| C1–C3 | B3의 글자색을 `#555555`, `#777777`, `#1d2740`으로 변경 | 모두 글자가 안 보임 | 회색 두 종류와 남색이 보임 |
| C4–C6 | 부모 보정 / 자식 보정 / 보정 뒤에 `background` 선언 | 모두 글자가 안 보임 | 모두 읽힘. C6은 단축 선언이 앞의 배경색을 초기화할 수 있음 |
| D1–D5 | 일반 `div`, 일반 `span`, 복사용 `span`, 안쪽 상속, `summary`에 B3 적용 | 다섯 칸 모두 글자가 안 보임 | 다섯 칸 모두 읽힘 |
| D6 | `details` 안 본문에 B3 적용 | 닫힌 화면만 있어 본문 판정 보류 | 펼친 화면에서 읽힘 |
| E1 | 노트 v2의 고정 바탕과 고정 글자색, 기존 보정 | 글자와 바탕이 구별되지 않아 읽기 어려움 | 펼친 본문까지 읽힘 |
| E2 | 노트 v3의 테마색 상속과 반투명 바탕 | 펼친 본문까지 읽힘 | 펼친 본문까지 읽힘 |

**라이트와 배치** · 라이트 화면에서는 두 노트 모두 읽혔다. 같은 `inline-block` 형제 `div` 두 개에 `44% + 56%`를 준 행은 두 테마 모두 웹에서 나란히 놓였고 앱에서는 오른쪽 칸이 아래로 내려갔다. 2차 C·D에서 조건을 나눠 다시 확인했다.

**재편집** · D6·E1·E2에 처음 넣은 `open=""` 세 개가 재편집본에 남지 않았다. 사라진 단계는 특정하지 않는다. 처음부터 보여야 하는 안내는 접기 밖에 둔다(11-1-2절). 글자색과 보정 선언이 남은 경우에도 앱에서 글자가 읽히지 않았다.

<a id="sec-a-21"></a>
#### 부록 A-21. 2차 · 글자색 비교와 두 칸 배치 [AR72-02]

**A·B 판독법** · 왼쪽 선에는 목표색을 직접 넣고 오른쪽 선에는 `currentColor`를 넣었다. B8은 양쪽 모두 `currentColor`다. 그림자로 그린 글자는 오른쪽 선과 색이 다를 수 있으므로 가운데 ■와 왼쪽 선을 비교했다. 라이트에서는 일반 글자도 읽혔다. B6의 짙은 외곽은 획을 두껍게 만들었다.

| 번호 | 입력 | 앱 다크 | 모바일 웹 다크 |
|---|---|---|---|
| A1·A2 | 흰 바탕 + 검정 / 여기에 `0.004` 추가 | 둘 다 글자가 안 보임 | A1은 옅은 회색, A2는 검정 |
| A3–A5 | 검정 `!important`, `rgb(32,32,32)`, `rgba(32,32,32,0.99)` | 세 칸 모두 글자가 안 보임 | 세 칸 모두 옅은 회색 |
| A6–A8 | 흰 바탕 파랑, 파랑 `!important`, 크림 바탕 파랑 | 세 칸 모두 글자가 안 보임 | 세 칸 모두 옅은 회색 |
| B1–B4 | `-webkit-text-fill-color` 검정, 파랑, 파랑 우선 지정, 파랑 복사용 `span` | 글자가 안 보임 | 옅은 회색 |
| B5 | `color:transparent` + `text-shadow:0 0 0 #164a84` | 파랑으로 읽힘 | 옅은 회색으로 보여 목표색과 다름 |
| B6 | 사방으로 1px씩 검정 그림자 | 밝은 글자에 검정 윤곽 | 회색 글자에 검정 윤곽 |
| B7 | 크림 바탕 중앙 16–84%에 `#273446` 띠와 흰 글자 | 읽힘 | 읽힘 |
| B8 | 테마색 상속 + `rgba(128,128,128,0.10)` | 읽힘 | 읽힘 |

**재편집** · A3·A7의 `!important`는 남았다. B1–B4에서 `-webkit-text-fill-color`는 모두 사라졌다. B4의 `span.user-select-all`은 남았다. B5·B6은 `text-shadow`가 남았지만 두 환경의 표시 결과가 달랐다. 1차와 2차에서 웹 다크의 표시 결과도 달라 페이지 진입 순서나 특정 스크립트를 원인으로 확정할 수 없다.

**C · `inline-block` 비교** · ‘한 줄’은 두 칸이 나란히 놓인 상태다. 오른쪽 칸에는 C4를 제외하고 `box-sizing:border-box`와 1px 테두리가 있다. 앱과 웹 각각 두 테마에서 같은 배치가 관찰됐다.

| 번호 | 자식과 폭 | 조건 | 앱 라이트·다크 | 웹 라이트·다크 |
|---|---|---|---|---|
| C1 | `div` 44% + 56% | 원문에서 태그를 붙임 | 두 줄 | 한 줄 |
| C2 | `div` 44% + 56% | 사이에 공백 한 칸 | 두 줄 | 한 줄 |
| C3 | `div` 44% + 56% | 공백 한 칸, 부모 0px, 양쪽 자식 14px | 한 줄 | 한 줄 |
| C4 | `div` 44% + 56% | 오른쪽 테두리 제거 | 두 줄 | 한 줄 |
| C5 | `div` 44% + 55% | 여유 1% | 두 줄 | 한 줄 |
| C6 | `div` 44% + 52% | 여유 4% | 한 줄 | 한 줄 |
| C7 | `span` 44% + 56% | 태그를 붙임 | 한 줄 | 한 줄 |
| C8 | `span` 44% + 52% | 태그를 붙임 | 한 줄 | 한 줄 |

**공백의 영향** · 재편집본의 C1·C2는 모두 `div` 사이에 개행과 들여쓰기가 생겨 원래 공백 차이를 구분할 수 없었다. C7·C8의 `span`은 붙어 있었다. 로컬 Chromium에서 형제 `div` 사이에 개행과 들여쓰기를 넣자 320·360·390px에서 C1·C2·C4·C5가, 412px에서는 C1·C2·C4가 내려갔다. 공백을 없앤 사본에서는 모두 한 줄이었다. 공백이 유력한 요인이지만 실제 앱이 받은 HTML과 공백 처리 단계는 확인하지 못했다. 4%를 모든 기기의 안전 여백으로 쓰지 않는다.

| 번호 | 대안 | 네 모바일 화면에서 본 결과 |
|---|---|---|
| D1·D2 | 부모와 자식을 모두 `div` 또는 모두 `span`으로 구성한 `inline-flex` | 6px 간격의 두 칸 유지 |
| D3 | `display:table` + 너비 50%인 `table-cell` 두 개 | 두 칸 유지 |
| D4 | `table`, `tr`, `td`에 각각 `border:0`, 셀 너비 50% | 두 칸 유지. 실제 표가 필요한 경우에 한해 사용 |
| D5·D6 | 왼쪽에 같은 긴 문장, D1 / D3 구조 | 두 칸 유지, 왼쪽 칸 안에서 줄바꿈. D5의 오른쪽 글자는 위쪽, D6은 세로 가운데 |

두 칸 배치 결과는 해당 짧은 표제와 한글 문장에 한정한다. 긴 URL, 이미지, 버튼, 글자 확대까지 같은 결과를 보장하지 않는다. 적용 예제는 11-1-1절과 10-2-4절에 있다.

<a id="sec-a-22"></a>
#### 부록 A-22. 3차 · 고정색 본문과 선택 영역 [AR72-03]

**A · 파란 글자와 왼쪽 기준선** · 앱 라이트와 모바일 웹 라이트·다크에서는 A1–A6이 모두 파랗게 보였다. 아래 표에서 차이가 난 환경은 앱 다크다. 보정은 검정 `background-color`의 알파, 그림자는 투명 글자에 적용한 이동·흐림 0의 파란 `text-shadow`를 뜻한다.

| 번호 | 조건 | 앱 다크 |
|---|---|---|
| A1 | 일반 파란 글자 | 흰 칸에서 글자가 안 보임 |
| A2 | 일반 파란 글자 + `0.004` | 흰 칸에서 글자가 안 보임 |
| A3 | 그림자만 | 파랑 |
| A4 | 그림자 + `0.004` | 파랑 |
| A5 | A4의 `color:transparent`에 `!important` 추가 | 파랑 |
| A6 | 그림자 + `0.05` | 파랑 |

**B–D · 네 모바일 화면에서 공통으로 관찰한 표시** · B2는 A4를 반복한 비교 칸이다. 두 칸짜리 A·B 행은 `inline-flex`에 왼쪽 `flex:1 1 0`, 오른쪽 `flex:0 0 51%`, `gap:6px`를 적용했다. 각 행에서 이름과 색 표본이 나란히 보였다.

| 번호 | 시험 내용 | 관찰 결과 |
|---|---|---|
| B1–B3 | 흰색 `#fff` 위 검정 `#202020`, 파랑 `#164a84`, 갈색 `#744327` | 세 색이 구별되고 왼쪽 선과 비슷하게 보임 |
| B4–B6 | 크림색 `#fff8e6` 위 같은 순서의 세 색 | 세 색 모두 읽힘 |
| C1·C2 | 흰 바탕 24px 굵은 검정 제목, 크림 바탕 13px 보통 굵기 갈색 문구 | 큰 제목과 작은 글씨 모두 읽힘 |
| C3·C4 | 15px 본문에 직접 적용 / 바깥에 적용 후 내부 `div`와 `span`에 상속 | 각 화면에서 두 문단의 색과 줄바꿈이 같았고 인용문 앞 `br`도 유지 |
| C5 | 크림 바탕의 부모 + 제목과 본문 각각 보정 | 파란 제목과 갈색 본문 구별. 앱에서 본문 끝이 다음 줄로 넘어감 |
| C6 | 검정 본문 + 서로 다른 두 `span` | 날짜는 파랑, 시각은 갈색으로 표시 |
| D1·D2 | `span.user-select-all`에 같은 세 줄을 테마색 / 흰 바탕 파랑으로 표시 | 두 칸 모두 세 줄과 특수문자가 보임 |
| D3 | `summary`와 본문 모두 A4 | 갈색 제목과 펼친 검정 본문은 읽힘. 기본 삼각형이 안 보임 |
| D4 | 테마색 제목과 크림 바탕 A4 본문 | 제목의 삼각형과 펼친 파란 본문이 모두 보임 |

**보존과 복사** · 재편집본에는 A4의 선언, D1–D4의 `span.user-select-all`과 `br`, 두 `details`와 `summary`가 남았다. 로컬 Chromium에서 선택용 클래스의 동작을 따로 재현하고 360·820px에서 일반 텍스트로 붙여넣은 결과는 아래와 같았다. 실제 휴대폰에서 한 번에 선택되는지, 붙여넣은 평문의 개행과 기호가 같은지는 **미확인**이다. 게시 화면에 세 줄이 보인다는 사실만으로 복사 성공을 기록하지 않는다.

```text
[첫 줄] 서점의 기차표
둘째 줄 · Aa 0123 & <기록>
[끝] 한 번 더
```

**판정** · 앱 다크에서 A2가 실패하고 A3–A6이 읽혔다. 웹 다크에서 2차 B5와 3차 A3의 결과는 일치하지 않았다. 고정된 밝은 바탕에는 여섯 색 조합과 실제 본문까지 확인한 3차 A4를 권장한다. 제목 삼각형은 D4처럼 보존한다. 조합을 바꾼 예제는 `pattern-derived`로 다룬다.

<a id="sec-a-23"></a>
#### 부록 A-23. v7.2 개정 요약과 배포 전 판단

| 용도 | v7.2에서 적용할 기준 | 근거 |
|---|---|---|
| 일반 안내와 복사용 노트 | 테마색 상속, 반투명 중성 바탕, 선택 범위 밖의 안내 | 6-8절, 11-1-8절, 부록 A-20절 E2 |
| 고정된 밝은 바탕 | 3차 A4를 글자 구역에 적용하고 그림자색과 바탕의 대비 확인 | 10-1-7-1절, 부록 A-22절 A–C |
| 접기 | 기본 삼각형은 테마색으로 남기고 필요시 본문만 A4 적용. 초기 열림에 의존하지 않음 | 11-1-2절, 부록 A-20절 D·E, 부록 A-22절 D |
| 같은 줄의 두 칸 | `inline-flex` 우선. 비율 고정은 공백 영향을 차단. 긴 본문은 한 열 | 11-1-1절, 10-2-4절, 부록 A-21절 C·D |
| 사용하지 않을 단독 대책 | `0.004`만 추가, `!important`, 색 표기 변경, `-webkit-text-fill-color`, 테두리 제거, 폭 1% 축소 | 부록 A-20–A-22절 |
| 추가 확인 | 실기기 평문, 다른 기기·테마, 그림자가 사라지는 환경, 변형된 예제와 실제 링크 | 12-4-1절 |

**변경한 절** · 04장과 06장의 기본 규칙, 8-2절·9-2절·11-1절 계열의 색상 예제, 10-1절의 바탕별 선택법, 10-2절의 배치 기준, 7-3–12장의 제작·검수 절차를 함께 갱신했다.

**관련 예제** · 9-2-2절·9-2-6절의 두 칸 예제는 좁은 화면을 고려해 좌우 패딩을 줄였다. 11-1-4절·11-1-5-1절의 너비 100%인 두 칸 행에는 패딩을 포함해 폭을 계산하도록 `box-sizing:border-box`를 추가했다. 8-2-1절·11-3절 B6의 다운로드 버튼과 8-2-2절의 접기 제목은 그림자가 없어도 읽히도록 짙은 면과 밝은 일반 글자로 바꿨다. 이 예제 변경은 로컬 확인 범위다.

**v7.2 예제 검수** · 로컬 Chromium에서 HTML 예제 78개에 시험용 토큰 값을 넣고 280·320·360·412·900px 창, 밝고 어두운 페이지 배경, 접기 전후를 비교했다. 각 예제의 바깥 폭을 넘는 가로 스크롤은 관찰되지 않았다. 실제 이미지·링크와 사이트 클래스 전체, 앱의 색 변환은 재현하지 않았다. 개별 작품에 적용할 때는 12-4-1절에 따라 게시 화면을 확인한다.

부록 A-5절의 과거 웹 기록과 부록 A-6–A-19절의 기존 시험은 해당 시점과 조건에서 읽는다.

<a id="sec-a-24"></a>
#### 부록 A-24. 나비 정원 6·7차 · 장식 글자, 접기와 픽셀 그림

**자료와 판정 범위** · 2026-12-27의 시험용 HTML과 제공된 게시 화면을 비교했다. 6차는 앱 캡처가 있는 항목, 7차는 앱 양쪽 테마와 재편집 HTML을 근거로 삼았다. 5차 관찰 일지는 입력 예제만 확인해 성공 판정에서 제외했다. 아래의 ‘유지’는 화면에서 형태와 색이 구별됐다는 뜻이다. 픽셀 단위의 원색 일치나 모든 기기에서의 지원을 뜻하지 않는다.

**6차** [AR73-06] · 나비 정원 관찰 일지 Ⅱ

| 항목 | 확인한 내용 | 적용 범위 |
|---|---|---|
| A · 이미지 글자 | 앱 다크에서 원본 무늬 A0이 보였다. 분리형 A1(영문)과 A3(한글)은 직사각형, 단축형 A2는 BLOOM의 획 안에 무늬가 보였다 | 한글 단축형은 7차에서 비교했다 |
| B · 열린 기호 | 앱 다크의 B0은 가로선 위에 점이 남았다. B1은 덮개를 넓히고 B2는 음수 여백을 사용했다. 두 방식 모두 밝은 사각형이 바탕과 구별됐다 | 세로획을 덮는 문제와 주변 바탕을 맞추는 문제를 따로 본다 |
| C · 다색 픽셀 그림 | C1 해 질 녘 32×16, C2 꽃밭의 나비 32×32, C3 등대와 돛단배 64×32에 각각 512·1,024·2,048개의 `box-shadow` 항목이 있었다. 앱 양쪽 테마에서 세 그림과 아래쪽 형상이 보였다 | 일부 화면에서 댓글 버튼이 모서리를 가렸다. 2,048은 한 그림의 확인 사례로 기록한다. 처리 한도, 속도와 4,096개 표시는 미확인이다 |

**7차** [AR73-07] · 나비 정원 · 해 질 무렵

| 항목 | 앱 라이트 | 앱 다크 |
|---|---|---|
| A1·A3 · 이미지와 `background-clip:text` 분리 | 한글 획 안에 무늬 | 두 칸 모두 직사각형. A3의 보정도 막지 못함 |
| A2·A4 · `background:url(…) 50% 50% / cover no-repeat text` | 한글 획 안에 무늬 | 보정 유무와 관계없이 한글 획 안에 무늬 |
| B1·B2 · 그라데이션 | 두 칸 모두 다색 한글 | B1 분리형은 색띠, B2 단축형은 다색 한글 |
| B3 · 두 겹 윤곽선 | 뒤쪽 글자가 위로 어긋남 | 아래쪽에 윤곽선이 따로 보임 |
| C1–C3 · 열린 기호 | C1·C2는 가로선 주위가 행과 이어짐. C3 위쪽에 작은 점이 보임 | C1은 밝은 사각형이 노출되고 C2는 행과 이어짐. C3은 버튼 위쪽에 점이 남음 |
| D · 같은 자리의 두 장면 | 밤과 달이 보임 | 낮과 해가 보임. 밝은 바탕에서 일반 글자가 희게 변함 |

재편집 HTML에는 A·B의 분리형과 단축형이 모두 남았다. B3의 두 문구도 남아 복사 시 중복 가능성이 있다. 장식 제목은 `experimental`로 두고 실제 이미지의 사용 조건은 6-7절을 따른다. D는 서로 다른 장면이 찍혔다. 같은 테마에서 왕복할 때 눈금이 움직이지 않는지는 이 자료만으로 판정하지 않는다.

<a id="sec-a-25"></a>
#### 부록 A-25. 8차 · 글자색을 보호하는 조건 [AR73-08]

**근거** · 나비 정원 · 밤의 잉크. 입력과 재편집 HTML, PC 웹 녹화, 모바일 앱 라이트·다크 캡처를 비교했다. 시험 항목은 총 24개다. 인라인 `style` 193개는 순서와 값이 같았다. 표의 성공 범위는 당시의 각 예문이다.

| 항목 | 조건 | 결과 |
|---|---|---|
| A0–A4 | 같은 크림색 그라데이션 아래 검은 배경색을 생략하거나 알파 0.004·0.02·0.12·1로 변경 | 앱 다크에서 다섯 줄 모두 흰색에 가까워졌다. 종이 아래의 불투명도를 바꿔도 개선되지 않았다 |
| B1–B5 | 일반 글자에 보정만 적용, `!important`, 부모 상속, 인라인 `span`, RGB 표기 | 앱 다크에서 모두 흰색으로 보였다. B2의 우선 지정은 재편집본에 남았다 |
| C1 | 단색 그라데이션과 `background-clip:text` 분리 | 앱 다크에서 글자 자리에 짙은 띠가 생겼다 |
| C2·C3 | `background:linear-gradient(#173d3c,#173d3c) text`와 투명 글자. C3만 알파 0.004 추가 | 이 짧은 예문은 PC와 앱 양쪽 테마에서 읽혔다. C2를 확장한 9차의 PC 화면에서는 지정한 색이 사라졌다 |
| C4·C5 | C4는 3차 A4의 그림자와 보정, C5는 단축형에 같은 그림자와 보정을 결합 | 네 화면에서 읽혔다. C5의 추가 효과가 필요하다는 근거는 없다 |
| D1–D5 | `#111111`, `#173d3c`, `#565656`, `#666666`, `#716477`을 일반 `color`로 지정 | 앱 다크에서는 다섯 색 모두 밝은 글자로 보였다. 이 결과로 색 변환의 경계값을 정하지 않는다 |
| E1·E2 | 단축형에 알파 0.004 또는 검정 배경색을 넣고 `br`로 두 줄 구성 | 두 줄 모두 읽혔다. 9차의 보정 없는 자동 줄바꿈과 조건이 다르다 |
| E3·E4 | 짙은 바탕과 밝은 일반 글자 / 바탕과 글자색을 모두 생략 | 네 화면에서 읽혔다. E4는 테마에 따라 바탕과 글자가 함께 바뀌었다 |

**해석** · 앱 라이트와 PC 양쪽 테마에서 위 예문을 읽을 수 있었다. 일반 글자의 앱 다크 실패는 색상 코드와 선언 순서만 확인해서는 찾을 수 없었다. 같은 글을 저장한 뒤 읽기 화면에서 비교한다.

<a id="sec-a-26"></a>
#### 부록 A-26. 9차 · 실제 문단과 접기에서의 색 보존 [AR73-09]

**근거** · 나비 정원 · 아침 편지. 입력과 재편집 HTML, PC 웹 녹화 약 65초와 앱 캡처 10장을 대조했다. A0 한 칸과 두 방식의 여섯 쌍으로 총 13개다. 9차의 단축형은 8차 C2처럼 `background:… text;color:transparent`를 썼다. 그림자 방식은 8차 C4처럼 `color:transparent;text-shadow:0 0 0 색상;background-color:rgba(0,0,0,0.004)`를 썼다.

| 항목 | PC 라이트 | PC 다크 | 앱 라이트 | 앱 다크 |
|---|---|---|---|---|
| A0 · 일반 글자 | 검게 보임 | 옅어짐 | 짙은 초록 | 흰색에 가까워짐 |
| A1·A2 · 자동 줄바꿈 | A1 검정, A2 초록 | A1 흐림, A2 초록 | 둘 다 마지막 줄까지 초록 | 둘 다 마지막 줄까지 초록 |
| B1·B2 · 세 색과 굵기 | B1 검정으로 통일, B2 세 색 | B1 흐림, B2 세 색 | 둘 다 세 색 | 둘 다 세 색 |
| C1·C2 · 접기 제목, 본문, 서명 | C1 검정, C2 두 색 | C1 흐림, C2 두 색 | 둘 다 두 색 | 둘 다 두 색 |
| D1·D2 · 밝은 그라데이션 | D1 검정, D2 두 색 | D1 흐림, D2 두 색 | 둘 다 두 색 | 둘 다 두 색 |
| D3·D4 · 해와 언덕을 그린 CSS 풍경 | D3 검정, D4 두 색 | D3 흐림, D4 두 색 | 둘 다 두 색 | 둘 다 두 색 |
| E1·E2 · 선택 전 문구 | E1 검정, E2 두 색 | E1 흐림, E2 두 색 | 둘 다 두 색 | 둘 다 두 색 |

B2의 본문은 짙은 초록, ‘장미’는 굵은 자주색, ‘수레국화’는 굵은 파란색이었다. PC 녹화의 약 6초와 46초에서 B1·B2를 비교할 수 있다. C2는 기본 삼각형을 없애고 제목 안쪽의 `span`에 색을 지정했다. 펼친 본문과 서명은 보였으며 기본 삼각형 유지 여부는 3차 D4를 따른다. D3·D4는 CSS 배경만 사용했다. 실제 PNG 위의 글자색은 이 회차에서 확인하지 않았다.

**저장 후 변화** · 재편집본에도 `style` 142개가 남았다. 그중 8개에서 아래 선언이 한 개씩 빠졌다. 단축형의 `text` 16곳과 `text-shadow` 16곳은 모두 남았다. 저장 단계의 누락만으로 PC의 색 차이를 설명할 수 없다.

| 사라진 선언 | 위치 | 점검할 결과 |
|---|---|---|
| `overflow:hidden` | A–E의 바깥 틀 5곳 | 자식의 배경이 둥근 테두리 밖까지 네모나게 보일 수 있다 |
| `cursor:pointer` | 두 `summary` | 마우스 모양과 실제 열림을 따로 확인한다 |
| `overflow-wrap:anywhere` | 글 전체 1곳 | 한글 문단이 줄을 바꿔도 긴 영문·주소까지 검증된 것은 아니다 |

**선택과 붙여넣기** · PC 녹화에서 E1과 E2의 전체 문구를 선택하는 장면이 보인다. 두 줄의 재편집 HTML에서 ‘나비’ 앞뒤 공백이 `&nbsp;`로 바뀌었다. 아래는 입력 기준 문장이다. PC와 앱의 실제 붙여넣기 결과, 앱의 선택 동작은 미확인이다.

```text
정원 09 · 나비 두 마리 [끝]
```

**판정** · 배경 클리핑 단축형은 8차의 단문과 9차의 실전 구성이 PC에서 서로 달랐다. 9차에는 보정을 더한 단축형 전용 비교군이 없으므로 보정의 유무나 특정 브라우저를 원인으로 단정하지 않는다. 고정된 밝은 바탕에서 지정색이 필요하면 그림자 방식을 우선한다. 일반 문단은 테마색 상속이 기본이다.

<a id="sec-a-27"></a>
#### 부록 A-27. v7.3 개정 요약

| v7.2에서 이어지는 기준 | v7.3에서 추가한 판단 | 적용 위치 |
|---|---|---|
| 3차 A4로 고정 종이 위의 글자를 표시 | 8차 C4와 9차 A2·B2·C2·D2·D4·E2에서 PC와 앱의 표시를 재확인했다 | 04장, 10-1-7-1절, 10-1-7-2절 |
| 기본 펼침 표시를 보존 | 장식 기호의 점과 덮개, 제목의 색, 실제 열림은 각각 판정한다 | 11-1-2절, 부록 A-24절 |
| 편집기에 남은 선언과 게시 화면을 따로 검사 | 클리핑 분리형은 앱에서 띠로 보였고 단축형은 PC 실전 예문에서 색이 달라졌다 | 6-1절, 6-2절, 12-1절 |
| 복사한 평문을 비교 | 강조 구절 양옆의 줄바꿈 없는 공백도 확인한다 | 6-8절, 12-4-1절 |
| 픽셀 그림의 폭과 정렬을 확인 | 그림자 수와 마지막 행, 모서리의 가림을 함께 기록한다 | 11-7절, 부록 A-24절 |

**v7.3 로컬 검수** · 기존 HTML 예제 78개를 유지하고 10-1-7-2절에 예제 2개를 추가했다. 로컬 Chrome에서 임시 글자·색상 값을 넣고 280·320·360·412·900px 창, 밝은 바탕과 어두운 바탕, 접기 전후를 비교했다. 예제 바깥으로 가로 넘침은 관찰되지 않았다. 외부 이미지와 사이트 스타일은 불러오지 않았다. 이 검사는 앱의 테마 변환을 재현하지 않는다.

**배포 범위** · 기존 실험 번호와 과거 판의 판정은 유지했다. 새 응용 예제는 원본 시험과 구별한다. 이 판에서 추가한 결과만으로 모바일 웹, 다른 기기, 강제 색상, 인쇄, 대량 그림자의 상한 또는 클립보드 평문을 보장하지 않는다.

---

<a id="rev74"></a>
### v7.4 개정 요약

- 12개 장과 부록 2개로 정리했다. 실험 번호를 유지하고 영문 제목에는 한국어를 병기했다.
- AI에 자료를 전달하는 방법과 복사용 요청 예시 3개를 추가했다. 직접 작성할 때는 기존 예제로 시작할 수 있다.
- 새 글 제작 경로에 [7-2절](#sec-7-2)과 [7-3절](#sec-7-3)을 연결하고, [11-1절](#sec-11-1)부터 [11-14절](#sec-11-14)까지의 예제를 기능별로 찾을 수 있게 했다.
- v7.3의 기술 규칙과 시험 결과는 당시 적용 범위를 유지한다. 이번 판에서 추가한 문서 이용 안내는 새 실험 근거에 해당하지 않는다.

---

<a id="sec-a-28"></a>
#### 부록 A-28. 같은 WebP를 세 곳에 넣었을 때 [AR75-01]

**시험 목적** · 움직이는 그림을 일반 삽화, 표지 배경, 접기 안에 넣었을 때 재생 버튼과 투명 영역이 어떻게 보이는지 비교했다. [표지 적용 방법으로 돌아가기](#sec-11-6-5)

**자료와 조건** · 2026년 12월 27일에 제공된 게시글 HTML 한 건, PC 화면 녹화 45.9초, 모바일 캡처 4장을 대조했다. 라이트·다크 화면이 모두 있다. 시험 원본은 투명한 바탕에서 빨간 점이 한 바퀴 도는 288×288 WebP다. 96프레임의 총 재생 시간은 7,999ms이며 반복 횟수 설정은 무한이다. 아래 시각은 PC 녹화 시작점 기준이다.

| 배치 | PC 녹화에서 관찰 | 모바일 캡처에서 관찰 |
|---|---|---|
| A · 일반 `img` | 1.5~8초에 `0:07 / 0:08`과 재생 막대가 보이고 점이 멈춰 있었다. 20초의 다크 화면에서 그림 바탕이 흰색이었다. | 라이트·다크 모두 중앙 재생 버튼과 `0:00 / 0:08` 표시가 보였다. |
| B · `div` 배경 | 0.5~10.5초에 점이 한 바퀴를 돌아 계속 이동했다. A가 멈춰 있는 동안에도 움직였다. 20초에 어두운 바탕이 그림 사이로 비쳤다. 조작부는 보이지 않았다. | 두 테마 모두 조작부가 없었다. 점은 라이트에서 9시, 다크에서 5시 부근에 있었다. 투명 영역으로 바탕색이 보였다. |
| C · `details` 안의 `img` | 23.5초에는 어두운 바탕이 보였고 24초에는 재생되면서 그림 뒤가 흰색으로 바뀌었다. 42~45.5초에 접고 다시 펼친 뒤에도 점이 움직였다. | 펼친 상태에서 다크는 중앙 버튼과 `0:00 / 0:08`이 보였다. 라이트에서는 점이 3시 부근에 있고 조작부는 보이지 않았다. |

**코드와 화면을 대조한 결과**

- 제공된 HTML에는 A와 C의 보이는 `img` 두 개, B의 `background:url(…)` 하나, 크기를 0px로 둔 보관용 `img` 하나가 있다. 모두 동일한 서명 주소를 사용했다. `video` 태그는 없었다.
- A와 C에서 확인한 것은 **읽기 화면의 플레이어 표시**다. 실제 전송 형식이나 변환 시점은 확인하지 않았다. PC에서 재생 중 보인 흰 바탕은 재생 전 화면만 보고 예측하기 어렵다.
- B에서 관찰한 반복은 PC 녹화로 확인했다. 모바일 사진으로는 자동 시작·연속 반복·다시 펼친 뒤의 재생을 판정할 수 없다. 원본의 알파값이 픽셀 단위로 보존됐는지도 검사하지 않았다. **[증보]** 이후 다른 글에서 폰 브라우저의 자동 시작을 확인했다([부록 A-36절](#sec-a-36)).
- A·B·C는 한 글에 있었다. B만 둔 글, 접기 내부의 CSS 배경, 별도 모바일 웹 환경, 다른 기기·버전·파일 형식 및 주소 만료 뒤의 동작은 이 시험에서 확인하지 않았다. [11-6-5절](#sec-11-6-5)의 단독 표지 예제는 이 결과를 응용했다.

**다시 시험하는 방법** · 같은 글에 올린 한 파일로 세 배치를 만든다. 저장 후 화면에서 먼저 아무것도 누르지 않고 원본 두 주기 이상 지켜본다. 다음으로 A를 멈추고 B의 움직임을 비교한다. C는 재생 전후와 닫았다 다시 연 상태를 기록한다. 밝은 테마와 어두운 테마를 따로 확인하고 다시 연 HTML도 보관한다.

<a id="rev75"></a>
### v7.5 개정 요약

- [11-6-5절](#sec-11-6-5)에 배치 선택표, 정사각형 표지 예제와 증상별 대처를 모았다. [6-7절](#sec-6-7)의 같은 글 주소와 원본 보관 규칙을 연결했다.
- [요청 예시](#ch02), [목적별 찾기](#find), [구성 요소](#ch11), [검수](#ch12)에서 움직이는 WebP를 찾을 수 있다.
- 직전 판의 HTML 예제 80개를 유지하고 표지 예제 1개를 추가했다. 이전 판의 실험 안내는 이 부록의 버전별 목록 아래에 모았다.

---

<a id="sec-a-29"></a>
#### 부록 A-29. 필름 현상소 · 그림을 누르면 무엇이 열리는가 [AR76-01]

**네 실험의 공통 조건** · 2026-12-27에 기록한 게시글 입력 HTML과 저장 후 다시 연 HTML, PC 웹 녹화, 모바일 앱 캡처를 대조했다. 라이트·다크 화면의 표시와 실제 조작은 따로 판정했다. 아래에서 ‘남음’과 ‘빠짐’은 재편집본 기준이다. 편집기가 처리한 정확한 시점, 재저장 결과, 모바일 웹 동작은 확인하지 못했다. 기기별 픽셀값은 캡처의 물리 픽셀 대신 같은 화면에 넣은 기준선과 비교한 CSS px로 읽는다.

**공통 관찰** · 네 글의 `img`는 차례로 7·14·20·28개였다. 입력한 `alt`는 재편집본 69개 모두에서 빠졌다. 읽기 화면의 접근성 트리는 조사하지 않았다. 중요한 설명과 링크의 목적지는 글자로도 제공한다.

| 칸 | 입력과 재편집 결과 | 화면·조작과 적용 범위 |
|---|---|---|
| 00·01 | 같은 글에 올린 일반 사진과 `a > img`. 링크는 남고 `a`의 `display:inline-block`과 `max-width`는 빠짐 | PC에서 링크 사진을 누르면 외부 이동 확인창이 나타났다. |
| 02 | `details > summary > span > img` 구조 유지 | PC에서 제목 글자는 접기를 열고 닫았고 사진 클릭은 확대였다. [제목 구성](#sec-11-1-5-6) |
| 03 | `figure` 안에 `img`와 `figcaption`을 나란한 자식으로 배치. 두 컨테이너의 서식 유지 | 밝고 어두운 화면 모두 그림과 아래 설명이 표시됐다. |
| 04 | `a > div` 유지. 링크의 `text-decoration:none`은 빠짐 | PC에서 글자와 카드 안의 빈칸 모두 링크가 작동했다. [복합 카드](#sec-11-1-6-1) |
| 05 | 외부 MP4 한 건의 `src`가 `/blocked.mp4`로 바뀜. `video`, `controls`, `muted`, `playsinline`, `loop`, `poster`, `preload="none"`과 크기·스타일은 유지 | 해당 외부 원본의 재생은 확인할 수 없었다. 다른 호스트의 차단 여부는 미확인이다. [같은 글에 올린 영상](#sec-a-30) |
| 06 | `section`·`article`·`aside`와 그 요소의 서식이 빠짐 | 내부의 `h3`·`strong`·`div`와 문구는 남았다. 구획 서식은 `div`에 둔다. |
| 07 | 사진의 `usemap`과 `map`·`area`가 빠짐 | 사진과 따로 만든 글자 링크는 남았다. 영역별 이동은 별도 링크로 제공한다. |
| 08A·B | `width="156" height="156"`은 CSS `width:156px`과 `height:156px`로 변환. 별도 사진의 `loading="lazy"`는 빠짐 | 08A의 폭은 156px 기준선과 맞았다. 높이 처리와 지연 로딩 시점은 이 비교만으로 알 수 없다. |

<a id="sec-a-30"></a>
#### 부록 A-30. 청사진 · 업로드한 영상, 사진 폭과 카드 링크 [AR76-02]

**A. 같은 글에 올린 MP4** · 무음 6초 영상 하나를 세 곳에 넣었다. 세 입력 모두 같은 `poster`와 `controls`·`muted`·`playsinline`·`preload="metadata"`를 사용했다. 재편집본에서는 세 영상의 속성과 값이 같아졌다.

| 칸 | 추가한 재생 속성 | 재편집본 | PC 녹화 | 모바일 앱 조작 보고 |
|---|---|---|---|---|
| A1 | `autoplay`와 `loop` | `autoplay` 빠짐, `loop` 남음 | 반복 확인 | 눌러서 시작한 뒤 반복 |
| A2 | `loop` | `loop` 남음 | 반복 미확인 | 눌러서 시작한 뒤 반복 |
| A3 | 둘 다 생략 | `loop`가 추가됨 | 반복 확인 | 눌러서 시작한 뒤 반복 |

PC의 최초 자동 시작, 지정한 포스터가 실제로 표시됐는지, 전체 화면 전환과 유음 영상의 음소거 효과는 미확인이다. 조작부와 재생을 직접 확인하는 절차는 [11-1-5-7절](#sec-11-1-5-7)에 있다.

**B·D. 사진 폭** · 800×450 눈금 사진을 썼다. 기본 틀은 240px, D7·D8은 160px이다. 별도 상한을 쓴 D4 외에는 `max-width:100%`를 넣었다. 표는 사진의 크기 관련 값만 비교한다.

| 칸 | 입력 | 재편집 HTML | PC·앱 표시 |
|---|---|---|---|
| B1 | 별도 폭·높이 없음 | 상한 유지 | 240×135 |
| B2·B3 | HTML `width="160"` 또는 CSS `width:160px` | 둘 다 CSS `width:160px` | 160×90 |
| B4 | HTML `width="160" height="90"` | 두 축 모두 CSS 픽셀값 | 160×90 |
| D1·D2 | HTML 폭 16 또는 640 | 폭 16px 또는 640px와 상한 유지 | 폭 16px 또는 부모 폭 240px |
| D3 | HTML 폭 16과 `min-width:96px` | 지정 폭과 하한 유지 | 폭 96px |
| D4 | HTML 폭 160과 `max-width:96px` | 지정 폭과 상한 유지 | 폭 96px |
| D5·D7 | HTML `width="50%"` | 퍼센트 속성 빠짐 | 부모 폭 전체인 240px·160px |
| D6·D8 | CSS `width:50%` | 퍼센트 유지 | 부모 폭 절반인 120px·80px |

**C. 같은 목적지를 가리킨 세 링크** · C1 글자, C2 사진, C3 카드의 사진·제목·오른쪽 안쪽 여백까지 PC의 다섯 위치에서 외부 이동 확인창이 나타났다. 모바일은 세 링크가 모두 이동했다는 사용자 보고가 있다. 모바일의 세부 터치 좌표는 따로 집계하지 않았다. `href`·`target`·`rel`과 카드 안쪽 `div`는 남고 `a`의 `text-decoration:none`은 빠졌다. [카드 코드](#sec-11-1-6-1)

<a id="sec-a-31"></a>
#### 부록 A-31. 인쇄소 교정지 · 사진에 직접 준 크기와 효과 [AR76-03]

800×450 사진 20개를 비교했다. A2를 비롯한 가로 기준은 HTML `width="160"`, B의 정사각형 지정은 HTML `width="160" height="160"`이다. [폭 선택표](#sec-11-1-5-4)

| 칸 | 재편집 결과 | 게시 화면에서 확인한 점 |
|---|---|---|
| A0·A1 | 크기 속성이 없는 A1에서 CSS `width:100%` 유지 | A0도 틀을 채워 외형만으로는 둘을 구별하기 어렵다. |
| A2·A3·A4 | A2의 숫자 폭은 CSS 160px로 변환. A3의 `width:100%` 자리에 160px가 남고 A4의 `height:auto`는 유지 | 가로 160px에 원본 비율이 유지됐다. |
| A5 | 사진의 `aspect-ratio:1 / 1` 유지 | PC와 앱 모두 160×160으로 늘어나 가운데 원이 세로로 긴 타원이 됐다. |
| B0~B3 | B0의 두 축이 CSS 160px로 바뀌었다. B1의 `height:auto`, B2·B3의 `object-fit:cover`·`contain`은 남지 않아 네 칸의 최종 크기 선언이 같았다. | **PC는 160×160, 앱은 160×90**이었다. 앱에서 원본 비율이 보인 B3도 `contain`의 효과로 판정할 수 없다. |
| C0~C2 | C0 대비 `border-radius:24px`, `box-shadow:8px 8px 0 #D34929` 각각 유지 | 사진의 둥근 모서리와 주홍 그림자가 보였다. |
| C3~C5 | `filter:grayscale(100%)`, `opacity:0.4`, `transform:rotate(180deg)` 빠짐 | 색과 진하기, 숫자 방향이 기준과 같았다. |
| D0·D1 | D1의 `display:block`은 빠지고 `fr-fil fr-dib`가 보였다. 나머지 19개는 `fr-fic fr-dii`였다. | D1에서 뒤따르는 표식이 다음 줄에 놓였다. 클래스가 결과를 만든 정확한 과정은 미확인이다. |
| D2 | `margin:0 0 0 24px` 빠짐 | 게시 화면의 사진은 오른쪽으로 이동했다. [전시실 A2](#sec-a-32)에서는 이동하지 않았다. |
| D3 | `padding:0 0 0 24px` 유지 | 테두리 안에 여백이 생겼다. PC에서는 사진 내용의 폭이 줄었고 앱에서는 유지됐다. |

이 값은 해당 조합을 편집기에 통과시킨 결과다. HTML 속성이 언제나 CSS보다 우선한다고 해석하지 않는다.

<a id="sec-a-32"></a>
#### 부록 A-32. 사진 전시실 · 같은 효과를 사진과 부모에 나눠 준 결과 [AR76-04]

**조건** · 16:9 가로 눈금 사진 28개와 각각의 직계 부모 `div`를 대조했다. A0·B0·C0·D0·D6은 기준 칸이다. 나머지 23칸에서 비교 대상으로 삼은 선언은 12칸에서 모두 남았고 3칸에서 일부만 남았으며 8칸에서 모두 빠졌다. 이 집계는 `alt` 등 공통 속성의 유지율이나 디자인 성공률을 나타내지 않는다.

| 칸 | 비교한 변경 | 재편집과 게시 화면 |
|---|---|---|
| A0·A1 | 왼쪽 정렬 → 부모 `text-align:center` | 사진 양옆의 여백이 같아졌다. |
| A2·A3 | 사진 또는 부모의 왼쪽 `margin` 24px | 사진 쪽은 빠지고 화면도 A0과 같았다. 부모 쪽은 남아 액자 전체가 두 눈금 이동했다. |
| A4·A5 | 사진 또는 부모의 왼쪽 `padding` 24px | 둘 다 남았다. A4의 사진 내용은 PC에서만 좁아졌다. A5는 양쪽 기기에서 액자와 사진 테두리 사이에 여백이 생겼다. |
| B0~B3 | 기준, 사진 반경 24px, 부모 반경 24px, 부모 반경과 `overflow:hidden` | B1은 사진이 둥글어졌다. B2·B3은 액자만 둥글고 사진 귀퉁이는 각졌다. B3의 `overflow`가 빠졌다. |
| B4·B5 | 사진 또는 액자에 `box-shadow:8px 8px 0 #B94D30` | 두 선언 모두 남았다. 사진의 그림자는 흰 여백 안에, 액자의 그림자는 바깥에 보였다. |
| C0·C1 | 기본 액자와 복합 장식 | 사진 반경 12px, 액자 여백 12px·반경 20px·그림자 `6px 6px 0 #816336`이 함께 적용됐다. |
| C2~C7 | 사진·부모에 차례로 흑백, 불투명도 0.4, 180도 회전 | `filter`·`opacity`·`transform`이 모두 빠졌다. 사진의 색과 방향, 안팎의 붉은 띠가 C0과 같았다. |
| D0~D2 | 원본 비율, 정사각형 부모, 정사각형 부모 안에서 가운데 정렬 | D0은 160×90, D1은 아래쪽에만 여백이 남았다. D2의 `inline-flex`와 두 축의 가운데 정렬이 남아 위아래 여백이 같았다. 원과 양쪽 십자 표시가 온전히 보였다. |
| D3~D5 | D3은 사진에 1:1만 지정, D4와 D5는 각각 `cover`와 `contain` 추가 | 세 칸 모두 사진의 `aspect-ratio`가 남고 중앙 원이 타원으로 늘어났다. D4·D5의 `object-fit`은 빠졌다. |
| D6·D7 | 90×90 틀에 폭 160px로 고정한 사진. D7에 `overflow:hidden` 추가 | D7의 `overflow`가 빠졌다. 두 칸 모두 PC는 주로 오른쪽, 앱은 양옆으로 넘쳐 두 십자 표시가 그대로 보였다. |

**편집기가 바꾼 공통 부분** · 숫자 폭을 넣은 22개는 같은 값의 CSS 픽셀 폭으로 바뀌었다. D0~D5는 HTML 크기 속성 없이 `width:100%`·`height:auto`·`max-width:100%`가 남았다. 사진 28개의 `vertical-align:top`은 빠지고 부모 28개에는 남았다. 사진 클래스는 입력 시 모두 `fr-fic fr-dii`였고 부모가 `inline-flex`인 D2·D6·D7에서만 `fr-fil fr-dib`가 됐다. 원인은 확인하지 못했다.

[액자와 정사각형 예제](#sec-11-1-5-5) · [게시 후 비교표](#sec-12-4-1)

<a id="rev76"></a>
### v7.6 개정 요약

- 일반 모드 붙여넣기 기록을 보존하고 HTML 모드에서 확인한 [표시 폭](#sec-11-1-5-4)과 [사진 장식](#sec-11-1-5-5)을 별도 기준으로 정리했다. 사진의 모서리와 그림자는 HTML 모드의 게시 결과를 반영해 사용 기준을 고쳤다.
- [그림 설명과 접기](#sec-11-1-5-6), [업로드한 MP4](#sec-11-1-5-7), [카드 전체 링크](#sec-11-1-6-1)의 예제와 기기별 검수 항목을 추가했다.
- 12장 구성과 HTML 예제 81개를 유지했다. 새 HTML 예제 7개는 시험에서 응용한 코드다. 실제 게시 결과는 AR76-01~04의 원래 조건을 기준으로 읽는다.

<a id="sec-a-33"></a>
#### 부록 A-33. 스위치 글 · 저장된 HTML에서 읽은 접기 장치 [EV-ARCA-SERVED-015] **[증보]**

**조건** · 2026-12-26. 누르는 장치가 여러 개 들어 있는 실제 게시글 한 편의 읽기 화면 소스를 받아 본문을 떼어 냈다. 통계를 내고 장치 부분(스위치, 적용 버튼, 터미널)을 찾아 읽었다. 한 줄씩 전부 읽은 것은 아니다. 그 소스를 로컬 Chromium에서 그대로 렌더해 스위치를 조작했다.

| 항목 | 저장된 HTML에 남아 있던 것 | 로컬 재현 |
|---|---|---|
| 뒤집힌 접기 | `details style="display:block"`, 본문에 `margin-bottom:-40000px`인 블록 하나, 숨길 내용은 접기 뒤 | 닫힘에서 켜진 스위치와 내용 표시, 열면 꺼진 모습만 남음. 줄인 예제에서 숨긴 내용은 약 −39650px로 이동하고 아래 내용이 빈자리를 메움 |
| 겹침 레이어 | `float:left;width:100%;margin-right:-100%`, 그 안에 화면 한 장씩. 접기 9겹 중첩 | 안쪽 화면이 첫 화면을 덮고, 보이지 않는 `summary`가 누름을 받음 |
| 누르는 자리 | `summary`에 `height:0`과 `list-style:none`, 안쪽 `span`에 크기와 음수 `margin-top` | 그린 버튼 위에서 눌림 |
| 한 번 재생 | `background-image:url(//ac.arca.live/…webp?expires=…&key=…&again=N)`, `background-size`, `background-repeat`. 배경 108곳, 파일 6종 | 반복 1회로 만든 시험용 WebP가 접기를 여는 순간 첫 장면부터 시작해 투명하게 끝남 |
| 그림 보관 | 여섯 파일의 `img`가 글 안에 없음. `expires` 값은 소스를 받기 직전 시각 | — |
| 두 겹 글자색 | 바깥 밝은 색, 안쪽 `span` 어두운 색 | 테마별 표시는 보지 못함 |

**확인하지 못한 것** · 움직이는 파일 자체, 올린 방법(작성자의 댓글 설명만 있음), 모바일과 앱에서의 조작.

[장치 만드는 법](#sec-11-15)

<a id="sec-a-34"></a>
#### 부록 A-34. 그림 위의 누르는 자리 · 실제 글의 DOM 실측 [EV-ARCA-LIVE-016] **[증보]**

**조건** · 2026-12-26. 줄어드는 그림 위에 퍼센트로 누르는 자리와 표시를 얹은 글을 저장한 뒤, 읽기 화면을 PC 브라우저에서 열어 스타일과 배치를 스크립트로 읽었다.

| 항목 | 결과 |
|---|---|
| 퍼센트 값 | `padding-top:29.190%`, `margin-left:21.286%`, `margin-top:20.940%`, `width:17.705%`가 그대로 남고 의도한 자리에 배치됨 |
| float 레이어 | `float:left;width:100%;margin-right:-100%` 유지 |
| 붙여 넣은 `img` | `<a target="_blank">`로 감싸이고 `width`·`height` 속성과 `loading="lazy"`가 붙음. 계산된 `position`은 `relative` |
| 그 위의 표시와 누르는 자리 | 좌표는 맞았으나 화면에 보이지 않았고 눌러도 접기가 열리지 않음 |

그림을 배경으로 바꾼 뒤의 결과는 [부록 A-35절](#sec-a-35)에 있다. `loading="lazy"`는 [부록 A-29절](#sec-a-29) 08B에서 입력한 값이 빠진 것과 다른 경우다. 여기서는 입력하지 않은 값이 읽기 화면에 붙어 있었다.

[누르는 자리 규칙](#sec-11-15-4)

<a id="sec-a-35"></a>
#### 부록 A-35. 그림을 모두 배경으로 넣은 소개글 · 게시 후 확인 [EV-ARCA-LIVE-017] **[증보]**

**조건** · 2026-12-26. 장치에 쓰는 그림을 전부 `background:url()`로 바꾸고 보관용 `img`를 크기 0으로 둔 소개글을 저장했다. 작성자가 게시 화면에서 네 부분이 모두 동작한다고 확인했다. 어느 기기와 테마였는지는 기록되지 않았다.

| 부분 | 구조 | 결과 |
|---|---|---|
| 누르면 사라지는 작은 칸 | `height:0` 틀 안에 접기(보이지 않는 `summary`, `-40000px` 블록), 1px 블록, float로 그린 칸. 같은 틀에 앞선 float 없음 | 누르면 사라지고 다시 누르면 돌아옴 |
| 표시 | `summary` 안의 작은 원과 ✦ | 배경 그림 위에서 보임 |
| 인물 누끼 | `inline-block` 배경, 테두리 있는 칸은 일반 블록 | 인물이 칸 위에 그려짐 |
| 줄 전체를 누르는 체크 | 줄을 `summary`로, 체크는 `height:Npx;margin-top:-Npx`로 겹침 | 체크가 들어가고 아래 줄이 밀리지 않음 |
| 제목 안의 아이콘 | `summary` 안 float `span`의 배경 | 보이고, 눌러도 접기가 동작 |
| 아치 틀 | `border-radius:190px 190px 6px 6px`, `padding-top` 퍼센트, 안쪽 1px 선, `background-size:auto 116%` | 미리 깎지 않은 원본이 아치로 표시됨 |

**세 조건을 찾은 과정** · 로컬에서 float 칸이 사라지지 않은 두 경우가 있었다. 접기 바로 뒤에 float만 둔 경우와, 같은 틀에 앞선 float가 있는 경우다. 1px 블록을 넣고 앞선 float를 일반 블록으로 바꾸자 사라졌다. 높이 0 틀이 없으면 바깥 틀의 높이를 잡을 float가 필요한데, 그 float가 다시 앞선 float가 된다.

**원형·금테 틀과 인물 카드, 버튼 아이콘 예제** · 2026-12-18에 로컬 Chromium 900px·360px에서 확인했다[EV-VIEW-014]. 완성된 모습은 실제 게시글 화면에서 봤으나 그 글의 HTML은 읽지 못했다.

[모양 틀](#sec-11-16) · [뒤집힌 접기의 세 조건](#sec-11-15-1)

<a id="sec-a-36"></a>
#### 부록 A-36. 소개글 세 편 · 스위치, 문, 한 장 그림, 움직이는 WebP [EV-ARCA-LIVE-018] **[증보]**

**조건** · 2026-12-28. 소개글 세 편을 HTML 모드로 저장한 뒤 작성자가 읽기 화면에서 직접 조작하고 결과를 알려 주었다. 화면 녹화와 저장된 HTML은 받지 않았다. 배치와 누름은 게시 전에 로컬 Chromium 860px·360px에서도 확인했다.

| 부분 | 구조 | 결과 | 확인 환경 |
|---|---|---|---|
| 그림자로 그린 스위치 | [11-15-8절](#sec-11-15-8), 손잡이의 기호 포함, 세 줄 | 누르면 켜지고 다시 누르면 접힘 | 게시 화면. 기기 기록 없음 |
| 켜진 스위치를 일반 요소로 겹친 앞 판 | 음수 `margin-top`의 `inline-block` | 켜진 스위치를 눌러도 접히지 않음. 제목을 눌러야 접힘 | 로컬 |
| 문을 덮는 안쪽 | [11-15-9절](#sec-11-15-9), 문 비율 161.375%, 남긴 자리 9.5% | 열리고, 남긴 자리를 눌러 닫힘 | 게시 화면. 기기 기록 없음 |
| `summary` 배경의 움직이는 WebP | 800×1291, 44프레임, 한 바퀴 약 5.2초, 무한 반복, 757KB | 저절로 움직임 | 폰 브라우저. 앱은 미확인 |
| 누를 때마다 다시 재생되는 WebP | [11-15-3절](#sec-11-15-3), 접기를 겹치고 주소 끝에 `&again=N`. 켤 때마다 밝아지는 그림과 앞에서부터 드러나는 글자 | 두 가지 모두 작동함 | 모바일 브라우저, 아카라이브 앱 |
| 한 장에 이어 붙인 표정 5칸 | [11-16-4절](#sec-11-16-4), 1200×240 | 다섯 칸이 각각 맞는 표정으로 표시됨 | 게시 화면 캡처 |

**주소의 유효 시간** · 같은 날 편집기에서 복사한 HTML 세 건의 `expires`를 붙여 넣은 시각과 비교했다. 세 건 모두 약 1시간 뒤였다. 주소를 받은 때부터 1시간이라는 해석은 이 값에서 추정한 것이다. 만료된 주소를 저장하면 어떻게 되는지는 시험하지 않았다.

[스위치](#sec-11-15-8) · [문 열기](#sec-11-15-9) · [한 장 그림](#sec-11-16-4) · [움직이는 WebP](#sec-11-6-5)

<a id="revsup"></a>
### v8.0 개정 요약

- v7.6의 12장 구성, 예제와 근거 기록을 그대로 두었다. 찾기 표 네 곳과 6-7절에 안내 줄을 더했다. 본문에서 고친 곳은 아래 2026-12-28 항목에 적었다.
- [11-15절](#sec-11-15) 누르면 바뀌는 화면, [11-16절](#sec-11-16) 배경으로 만드는 모양 틀을 더했다. v6.9 증보판(2026-12-18·12-26 보강)의 해당 내용을 이 판의 기준에 맞춰 옮긴 것이다.
- 옮기면서 바꾼 것: "`img`의 둥근 모서리는 지워진다"는 이전 서술을 빼고 [11-1-5-5절](#sec-11-1-5-5)의 HTML 모드 결과를 따랐다. 밝은 바탕에 `0.004` 보정만 쓴 예제는 짙은 바탕 예제로 바꿨다([부록 A-20절](#sec-a-20)~[부록 A-22절](#sec-a-22)의 결론). `summary` 안의 아이콘은 `img`에서 배경으로 바꿨다.
- 새 HTML 예제 10개는 로컬 Chromium에서 조작을 확인했다. 게시 후 확인 범위는 [부록 A-35절](#sec-a-35)의 표가 전부다.

**2026-12-28 추가** · [11-15-8절](#sec-11-15-8), [11-15-9절](#sec-11-15-9), [11-16-4절](#sec-11-16-4)과 예제 3개, 근거 [부록 A-36절](#sec-a-36)을 더했다. [6-7절](#sec-6-7)에 주소의 유효 시간을 적었다. [11-6-5절](#sec-11-6-5)의 "모바일의 자동 시작과 반복은 미확인"은 폰 브라우저 결과로 바꾸고 앱은 미확인으로 남겼다. 찾기 표와 오류 표에도 줄을 더했다. [요청 예시](#ch02)의 첫 항목을 넓게 부탁하고 조금씩 좁히는 방식으로 바꾸고, [5-13절](#sec-5-13) 컨셉을 좁히는 순서와 [5-14절](#sec-5-14) 단어와 말투를 더했다. [5-15절](#sec-5-15) AI가 사용자와 일하는 방법과 기능 설명을 쉽게 쓰는 기준도 더했다. 절 번호를 읽는 순서대로 다시 매기고 본문의 참조도 새 번호로 바꿨다. 여러 곳에 겹치던 설명은 한 곳에만 남기고 부록 B 색인은 뺐다.

---

[목차로 돌아가기](#contents) · [요청 예시](#ch02) · [목적별 찾기](#find) · [근거 읽는 법](#evidence)

**감사의 글** · 편집기 사용 사례와 실험 결과를 공유해 준 아카라이브 커뮤니티 구성원들에게 감사드린다.
