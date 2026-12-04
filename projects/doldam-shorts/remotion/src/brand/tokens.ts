// 돌담 Q&A 비주얼 아이덴티티 토큰 — docs/visual-identity.md 3~5장과 같은 값
export const C = {
  paper: '#FAF7F0',
  ivory: '#F3EEE3',
  green: '#2A5D44',
  greenTint: '#EAF0E8',
  ink: '#1A1C1A',
  inkSoft: '#4A4F4B',
  gold: '#C9A96E',
  goldLight: '#F6E2B4',
  rest: '#C8643B',
  night: '#121814',
  line: '#E2DBCC',
} as const;

// 명조: Noto Serif KR 설치 전에는 나눔명조로 대체
export const FONT = {
  serif: "'Noto Serif KR', 'Nanum Myeongjo', serif",
  sans: "'Pretendard', sans-serif",
};

export const LAYOUT = {
  w: 1080,
  h: 1920,
  safeTop: 250,
  safeBottom: 330,
  safeRight: 140,
  side: 72,
  captionTop: 300, // 자막 띠 위치 고정(모든 화면 공통)
  graphicTop: 640,
  graphicBottom: 1500,
};

export type ToneId = 'morning' | 'forest' | 'night';

// 스타일 프레임 톤 3안
export const TONES: Record<ToneId, {
  name: string;
  bg: string;
  text: string;
  textSoft: string;
  on: string; // 켜진 상징
  off: string; // 꺼진 상징
  accent: string; // 경로·한 획
  highlight: string; // 강조 띠
  highlightText: string;
  tagBg: string;
  tagText: string;
  grain: number;
}> = {
  morning: {
    name: '아침 종이', bg: C.paper, text: C.ink, textSoft: C.inkSoft, on: C.green, off: C.greenTint,
    accent: C.gold, highlight: C.goldLight, highlightText: C.ink, tagBg: C.green, tagText: C.paper, grain: 0.06,
  },
  forest: {
    name: '깊은 숲', bg: C.green, text: C.paper, textSoft: '#CFDCCF', on: C.goldLight, off: '#3D6E55',
    accent: C.gold, highlight: C.gold, highlightText: C.night, tagBg: C.paper, tagText: C.green, grain: 0.08,
  },
  night: {
    name: '저녁 금빛', bg: C.night, text: C.paper, textSoft: '#B9BDB5', on: C.gold, off: '#26302A',
    accent: C.gold, highlight: '#5A4A2C', highlightText: C.goldLight, tagBg: C.gold, tagText: C.night, grain: 0.1,
  },
};
