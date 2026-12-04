# DS01 대본·콘티 — 항암 중엔 누워서 쉬기만 해야 할까요?
_v0.1 · 2026-12-04 · 상태: 콘티 초안 (정호님 승인 전, 생성 전)_

목표 길이: 약 52초 · 1080×1920 · 30fps · 컷 10개 · 한 컷 = 내레이션 한 문장
내레이션 약 300자(공백 제외 기준 약 6자/초) — 컷 시각은 TTS가 준 문장 시작 시각으로 최종 확정

## 화면 공통 규칙

- **영상(배경)**: 드리미나에서 컷마다 이미지 1장 → 그 이미지로 5초 영상(이미지→영상). 같은 화풍 유지를 위해 1번 컷 이미지를 화풍 기준으로 삼아 나머지 이미지에 참고로 넣는다.
- **화풍**: 부드러운 3D 점토 일러스트, 따뜻한 아침 햇빛, 크림·연두·옅은 나무색, 얕은 심도, 느린 카메라 이동. **사람·얼굴·손 없음, 병원 간판·글자 없음, 의료 장비 클로즈업 없음.**
- **글자**: AI 영상 안에는 글자를 넣지 않는다(오타 위험). 자막·카드는 전부 코드로 위에 올린다.
  - 위쪽 자막 2줄까지, 굵은 고딕(Pretendard Bold), 흰 글자 + 짙은 녹색 반투명 띠, 핵심어 한 단어만 노란색.
  - 왼쪽 위 꼬리표 "돌담 Q&A · 항암 중 생활", 첫 화면만 "양산 돌담한방병원" 작게.
  - 위아래 15%, 오른쪽 15%(버튼 자리)는 비운다.
- **소리**: 내레이션 + (권리 확인된 음악이 생기면) 아주 작은 배경음. 지금은 음악 없음. 목표 -16 LUFS.

## 콘티

**컷 1 · 0~4초 · 질문**
- 내레이션: 항암 치료 중에는, 누워서 쉬기만 해야 할까요?
- 화면 글자: 항암 중엔 / **누워서 쉬기만** 해야 할까요?
- 장면: 아침 햇살이 드는 방, 정돈된 침대와 베개, 커튼이 살짝 흔들림. 카메라 천천히 앞으로.
- 드리미나 프롬프트(이미지): soft 3D clay illustration, cozy bedroom in warm morning light, neatly made bed with a pillow and folded blanket, sheer curtain, cream and light green palette, shallow depth of field, vertical 9:16, no people, no text
- 드리미나 프롬프트(영상): slow push-in toward the bed, curtain gently swaying, dust motes in sunlight, calm, no people

**컷 2 · 4~7초 · 짧은 답**
- 내레이션: 꼭 그렇지는 않습니다.
- 화면 글자: **꼭 그렇지는** 않습니다
- 장면: 커튼이 열리며 창밖 초록 숲이 보임.
- 프롬프트(이미지): same style, window with curtains half open revealing soft green forest outside, morning light streaming in, no people, no text
- 프롬프트(영상): curtains slowly opening, light brightening the room, gentle

**컷 3 · 7~14초 · 이유**
- 내레이션: 많은 암 치료 지침이, 몸 상태가 허락하는 범위에서 조금씩 움직이기를 권합니다. [원장님 확인]
- 화면 글자: 몸 상태가 허락하는 만큼 / **조금씩 움직이기**
- 하단 출처 줄: [출처 확인 후 넣음]
- 장면: 침대 옆에 가지런히 놓인 실내화 한 켤레, 햇빛이 바닥을 따라 길게.
- 프롬프트(이미지): same style, a pair of soft slippers neatly placed beside the bed on a wooden floor, long sunbeam on the floor, no people, no text
- 프롬프트(영상): slow lateral camera slide along the sunbeam toward the slippers

**컷 4 · 14~20초 · 확인할 것 ①**
- 내레이션: 처음에는 집 안이나 복도를, 몇 분 걷는 것부터 시작해 보세요.
- 화면 글자: ① 집 안·복도 / **몇 분 걷기**부터
- 장면: 햇빛 드는 조용한 복도, 바닥에 발자국 모양 빛이 하나씩 나타남(사람 없음).
- 프롬프트(이미지): same style, quiet bright hallway with wooden floor and plants, soft footprint-shaped light marks on the floor, no people, no text
- 프롬프트(영상): footprint light marks appear one by one along the hallway, slow forward camera move

**컷 5 · 20~26초 · 확인할 것 ②**
- 내레이션: 숨이 차거나 어지러우면, 바로 멈추고 쉬는 것이 먼저입니다.
- 화면 글자: ② 숨참·어지러움 → / **바로 멈추고 쉬기**
- 장면: 복도 창가의 나무 의자와 물 한 잔.
- 프롬프트(이미지): same style, wooden chair by a hallway window with a glass of water on a small side table, calm, no people, no text
- 프롬프트(영상): very slow push-in, light reflections on the water glass

**컷 6 · 26~30초 · 전환**
- 내레이션: 반대로, 이런 날은 쉬는 것이 좋습니다.
- 화면 글자: 이런 날은 / **쉬어 가세요**
- 장면: 해가 구름에 살짝 가려 방이 차분해짐, 담요가 덮인 의자.
- 프롬프트(이미지): same style, armchair with a soft knitted blanket, overcast gentle light through the window, cozy and quiet, no people, no text
- 프롬프트(영상): light slowly dims as a cloud passes, calm

**컷 7 · 30~37초 · 쉬어야 할 신호**
- 내레이션: 열이 나거나, 몹시 기운이 없거나, 평소와 다른 통증이 있는 날입니다. [원장님 확인]
- 화면 글자: 열 · 심한 기운 없음 · / **평소와 다른 통증**
- 장면: 협탁 위 체온계·찻잔·작은 메모장이 나란히(가까이 클로즈업하지 않음).
- 프롬프트(이미지): same style, bedside table with a digital thermometer, a cup of warm tea and a small notebook, soft light, no people, no readable text or numbers
- 프롬프트(영상): gentle steam rising from the tea, slow orbit around the table

**컷 8 · 37~44초 · 이럴 땐 먼저**
- 내레이션: 이런 증상이 있으면, 치료받는 병원 의료진에게 먼저 알려 주세요.
- 화면 글자: 증상이 있으면 / **치료받는 병원에 먼저**
- 장면: 메모장에 연필로 체크 표시가 그려짐, 옆에 휴대전화(화면 꺼짐).
- 프롬프트(이미지): same style, open small notebook with a pencil and a smartphone with a dark screen on a table, warm light, no people, no readable text
- 프롬프트(영상): a check mark draws itself on the notebook page, subtle

**컷 9 · 44~49초 · 정리**
- 내레이션: 얼마나, 어떻게 움직일지는 담당 의료진과 상의해 정하시면 됩니다.
- 화면 글자: 얼마나·어떻게는 / **담당 의료진과 상의**
- 장면: 창밖 숲길로 이어지는 산책로, 아침 안개.
- 프롬프트(이미지): same style, gentle forest walking path seen from a window, morning mist, wooden bench along the path, no people, no text
- 프롬프트(영상): slow crane up revealing the path into the forest

**컷 10 · 49~53초 · 끝 카드 (코드로 제작, AI 영상 없음 또는 컷 9 정지화면 흐리게)**
- 내레이션: 자세한 내용은 설명란 글에서 확인하세요. 양산 돌담한방병원이었습니다.
- 화면 글자: 양산 돌담한방병원 / 자세한 내용은 설명란 글에서
- 작은 글자: 일반 정보이며 진료 상담이 아닙니다. 몸 상태는 사람마다 다르니, 치료 일정은 담당 의료진과 먼저 상의하세요. · AI 음성 · [심의필 번호 자리]

## 생성 순서 (승인 후)

0. **목소리 시험**: ElevenLabs v3 등에서 목소리 후보 2~3개로 컷 1 문장만 → 정호님이 고름 (한국어로 표시된 목소리가 없어 영어 목소리의 한국어 발음을 들어 보고 결정)
1. 컷 1 이미지 → 화풍 확인 (정호님 OK)
2. 컷 2~9 이미지 (컷 1을 화풍 참고로)
3. 이미지 → 영상 (Seedance 2.5, 9:16, 5초) — 먼저 낮은 화질로 2컷 시험 → 괜찮으면 나머지
4. 내레이션 전체 TTS → 문장 시작 시각으로 컷 길이 확정
5. 자막·카드·끝 카드 코드로 합성 → 렌더 → 전달 전 검사 6가지

## 설명란 (초안)

항암 치료 중에는 누워서 쉬기만 해야 할까요? 몸 상태가 허락하는 날의 가벼운 움직임과, 쉬어야 하는 날의 신호를 정리했습니다.
자세한 글: [블로그 링크 — 게시 후]

돌담한방병원은 경남 양산에서 암 치료 전후 회복과 입원 요양을 돕는 한방병원입니다. 치료 방법은 담당 의료진과 상담 후 정합니다.
상담·입원 문의: [전화번호] · [홈페이지/블로그 링크]
※ 이 영상의 목소리는 AI 음성입니다. 일반 정보이며 개인의 진료 상담을 대신하지 않습니다.

## 해시태그

#항암 #항암부작용 #암환자운동 #암요양 #양산 #돌담한방병원 #돌담QnA
