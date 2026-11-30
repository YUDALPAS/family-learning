// 풀이서를 다시 올릴 때: 이미 있는 문항은 풀이(해설) 칸만 새것으로 바꾼다.
// 문제·보기·정답·보기해설(options[].why)·그림·공개 상태는 그대로 둔다. (문항 id가 같으면 같은 문제)
export const EXPLAIN_FIELDS = ['core', 'steps', 'mistakes', 'tip', 'link', 'source', 'goal', 'given', 'check', 'shortcut', 'cTitle', 'cMean', 'cWhy', 'cLink', 'cPitfall', 'cNext', 'here'];

const same = (a, b) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '');

// existing: 지금 저장된 문항들, fresh: 방금 읽은 문항들 → 해설이 달라진 문항의 새 사본
export function refreshExplanations(existing, fresh) {
  const byId = new Map(existing.map(i => [i.id, i]));
  const out = [];
  for (const f of fresh) {
    const old = byId.get(f.id);
    if (!old || EXPLAIN_FIELDS.every(k => same(old[k], f[k]))) continue;
    const next = { ...old };
    for (const k of EXPLAIN_FIELDS) next[k] = f[k];
    out.push(next);
  }
  return out;
}
