# 돌담한방병원 숏츠
_프로젝트 규칙 — v0.1 (2026-12-04)_

> 상위 오케스트레이터: [../../CLAUDE.md](../../CLAUDE.md) · 자매 프로젝트(블로그): [../doldam/](../doldam/)

## 목적

돌담한방병원(경남 양산, 암재활·암요양 입원 한방병원, https://doldamhospital.co.kr) 전용 세로 숏폼(유튜브 쇼츠·인스타 릴스)을 **꾸준히, 같은 품질로** 만든다.
주제 고르기 → 대본 → 촬영·소재 → 편집 → 의료광고 점검 → 원장님 승인 → 게시 → 반응 기록까지 한 폴더에서 관리한다.

## 작업 시작 전에 읽을 것

1. `~/.claude/skills/video-learning/INDEX.md` (정호님 전역 지침: 영상 제작 전 학습 노트 먼저)
2. 이 폴더의 [docs/brand-shorts.md](docs/brand-shorts.md) — 화면·자막·말투 규칙
3. [docs/formats.md](docs/formats.md) — 시험 중인 형식과 현재 집중 형식
4. [topics/backlog.md](topics/backlog.md) — 주제 후보
5. 운영 원칙 스킬: `clinic-shortform-ops` (형식 시험·지표·의료광고 점검표 `medad-phrases.md`)

## 트리거

- `돌담 쇼츠`, `돌담 숏츠 만들자`, `DS번호 만들자`(예: `DS03 만들자`), `돌담 릴스`, `돌담 쇼츠 주제`, `돌담 쇼츠 기록`

## 한 편 만드는 순서 (DSnn)

1. **주제 고르기**: `topics/backlog.md`에서 하나 → `episodes/DSnn-짧은제목/` 폴더를 `_template`에서 복사
2. **기획(brief.md)**: 고민 한 줄(대상 한 명 + 상황 + 시점), 형식, 노출형/전환형, 블로그 연결 글
3. **대본(script.md)**: [docs/script-guide.md](docs/script-guide.md) 기준 40~60초. 자막 줄·TTS 줄 따로
4. **장면표**: 장면마다 화면(원내 컷·글자 카드·원장 촬영)·자막·길이. 정지 이미지로 먼저 확인
5. **의료광고 점검(checklist.md)**: 금지 표현 0건, 대본 텍스트는 `python3 ../../shared/skills/medical-ad-blog/scripts/medad_check.py episodes/DSnn-*/script.md` 로 block 0 확인
6. **원장님 승인**: 대본·완성본 두 번. 승인자·날짜를 checklist.md에 기록
7. **편집·렌더**: 원본·완성 영상은 `output/`(git 제외). 렌더 후 2초 간격 프레임으로 자막 잘림·안전 영역 확인
8. **게시**: 사람이 직접 올린다(자동 업로드 안 함). 설명란 끝에 고정 소개 문단
9. **기록**: [tracking/log.md](tracking/log.md)에 3일째·14일째 지표

## 지켜야 할 것 (의료광고·개인정보)

- 의료법 제56조: 치료경험담·후기, 효과 보장·최상급, 다른 병원 비교·비방, 부작용 누락 금지.
- **암 관련 내용은 표준치료(수술·항암·방사선)를 대신한다는 뜻으로 읽히는 말 금지.** "치료 중 생활·회복·입원 준비"를 돕는 정보로만 쓴다.
- 환자 얼굴·이름·차트·병실 내 환자 모습, 치료 결과, 전후 비교 없음. AI가 환자를 연기하는 컷 없음.
- 원장님 얼굴·목소리 AI 합성은 서면 동의 + "AI 합성" 표기 + 심의 확인 후에만 (`doctor-avatar-shorts` 스킬).
- "연계·협진·대학병원 근처" 같은 말은 사실 확인된 것만. 확인 전엔 대본에 `[원장님 확인]` 표시.
- 유튜브·인스타는 의료광고 사전심의 대상 매체인지 게시 전 확인(일평균 이용자 10만 명 이상 매체 기준). 심의필 번호가 필요하면 화면·설명란에 넣는다.
- 다른 병원 영상은 형식만 참고한다. 장면·문장·음악을 가져오지 않는다.

## 비용

- 힉스필드·ElevenLabs 등 **유료 생성은 견적 보고 → 정호님 승인 후**. 무료 기본: 원내 실사진·실촬영 + 코드로 만든 글자 카드.

## 폴더

```
doldam-shorts/
├── CLAUDE.md            ← 이 파일
├── docs/                ← 브랜드·형식·대본 기준 (규칙)
├── topics/backlog.md    ← 주제 후보
├── episodes/DSnn-*/     ← 편별 brief·script·checklist (_template 복사)
├── tracking/log.md      ← 게시 후 반응 기록
├── assets/              ← 로고·원내 사진·음악(라이선스 기록 필수)
└── output/              ← 원본·렌더 영상 (git 제외)
```

## 커밋 접두어

`doldam-shorts:`
