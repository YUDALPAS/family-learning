// 과목별 학년·학기: 학교급 · 학년 · 학기를 골라 "고1 2학기", "방송대 2학년 2학기" 같은 글자로 저장한다.
export const LEVELS = [
  { key: '초', label: '초등학교', grades: 6 },
  { key: '중', label: '중학교', grades: 3 },
  { key: '고', label: '고등학교', grades: 3 },
  { key: '방송대', label: '대학(방송대)', grades: 4 },
];
export const TERMS = [1, 2];

const levelOf = key => LEVELS.find(l => l.key === key);

export function formatGradeTerm({ level, grade, term } = {}) {
  const l = levelOf(level);
  if (!l || !(grade >= 1 && grade <= l.grades) || !TERMS.includes(+term)) return '';
  return l.key === '방송대' ? `방송대 ${grade}학년 ${term}학기` : `${l.key}${grade} ${term}학기`;
}

export function parseGradeTerm(s) {
  const m = String(s ?? '').trim().match(/^(?:(초|중|고)(\d)|(방송대) (\d)학년) ([12])학기$/);
  if (!m) return null;
  const v = { level: m[1] || m[3], grade: +(m[2] || m[4]), term: +m[5] };
  return formatGradeTerm(v) ? v : null;
}
