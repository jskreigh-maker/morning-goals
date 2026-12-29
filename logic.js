const ymd = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');

// A goal day runs 4am to 4am. Elapsed hours, not wall clock, to match "subtract 4 hours" in the Goals Gate shortcut.
export const goalDay = (now = new Date()) => ymd(new Date(now.getTime() - 4 * 3600e3));

// The Sunday that starts the week containing `day` (YYYY-MM-DD).
export function weekOf(day) {
  const d = new Date(day + 'T12:00');
  d.setDate(d.getDate() - d.getDay());
  return ymd(d);
}

export function parseGoals(text) {
  const goals = [];
  text.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line) return;
    const [, key, value] = line.match(/^(goal|why|step|plan)\s*:\s*(.+)$/i) ?? [];
    if (!key) throw new Error(`Line ${i + 1} needs to start with Goal:, Why:, Step: or Plan: and then some text.`);
    const k = key.toLowerCase();
    if (k === 'goal') return goals.push({ goal: value, why: '', step: '', plan: [] });
    const g = goals.at(-1);
    if (!g) throw new Error('The first line needs to start with Goal:');
    if (k === 'plan') g.plan.push(value);
    else if (g[k]) throw new Error(`Line ${i + 1} is a second ${key}: for the same goal. Keep one.`);
    else g[k] = value;
  });
  if (!goals.length) throw new Error('Paste at least one line that starts with Goal:');
  return goals;
}

export const formatGoals = goals => goals.map(g => [
  `Goal: ${g.goal}`,
  g.why && `Why: ${g.why}`,
  g.step && `Step: ${g.step}`,
  ...g.plan.map(p => `Plan: ${p}`),
].filter(Boolean).join('\n')).join('\n\n');
