// node --check mọi khối <script> nội tuyến của index.html. Chạy: node kiem-script.mjs <index.html>
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const file = process.argv[2];
if (!file) { console.error('Thiếu đường dẫn index.html'); process.exit(2); }
const html = readFileSync(file, 'utf8');
const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
const dir = mkdtempSync(join(tmpdir(), 'kiem-script-'));
let n = 0, bad = 0, m;
while ((m = re.exec(html))) {
  const attrs = m[1] || '';
  if (/\bsrc\s*=/i.test(attrs)) continue;                                   // script ngoài
  const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
  if (type && !/^(text\/javascript|module|application\/javascript)$/i.test(type)) continue;   // json, template...
  if (!m[2].trim()) continue;
  n++;
  const f = join(dir, `khoi-${n}.${type === 'module' ? 'mjs' : 'js'}`);
  writeFileSync(f, m[2]);
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  const dong = html.slice(0, m.index).split('\n').length;
  if (r.status !== 0) { bad++; console.log(`LỖI khối ${n} (bắt đầu dòng ${dong}): ${(r.stderr || '').split('\n').slice(0, 4).join(' | ')}`); }
  else console.log(`ĐẠT khối ${n} (dòng ${dong}, ${m[2].length} kí tự)`);
}
rmSync(dir, { recursive: true, force: true });
console.log(`SCRIPT: ${n - bad}/${n} khối đạt node --check`);
process.exit(bad || !n ? 1 : 0);
