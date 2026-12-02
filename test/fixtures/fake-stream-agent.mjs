// Stands in for `claude -p --input-format stream-json`: one result per turn, exits when stdin ends.
// argv[2]: "reply" (sends a message, a reply turn follows), "silent" (sends, no reply), "none" (no send).
const mode = process.argv[2];
const out = (j) => process.stdout.write(`${JSON.stringify(j)}\n`);
const turn = (content, result) => {
  out({ type: 'assistant', message: { content } });
  out({ type: 'result', subtype: 'success', result, total_cost_usd: 0.01, num_turns: 1, session_id: 's1' });
};
let buf = '';
process.stdin.on('data', (d) => {
  buf += d;
  if (!buf.includes('\n')) return;
  buf = '';
  if (mode === 'none') return turn([{ type: 'text', text: 'From the vault.' }], 'From the vault.');
  turn([{ type: 'tool_use', name: 'SendMessage', input: { to: 'other', message: 'what?' } }], 'I asked other what it did.');
  if (mode === 'reply') setTimeout(() => turn([{ type: 'text', text: 'It fixed the theme.' }], 'It fixed the theme.'), 100);
});
process.stdin.on('end', () => process.exit(0));
