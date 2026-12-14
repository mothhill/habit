# -*- coding: utf-8 -*-
"""Thử KHÓI giao diện app bằng dữ liệu GIẢ (mock.js chặn fetch, không gọi máy chủ thật, không dữ liệu học sinh).
Chạy: python thu-khoi.py [đường_dẫn_index.html]   (mặc định: biến INDEX_HTML, rồi ../../../sua-auto-c/index.html)
Chromium: mặc định dùng Chrome cài sẵn (channel=chrome); đặt PW_CHANNEL= (rỗng) để dùng Chromium của Playwright (CI)."""
import os, sys, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else os.environ.get('INDEX_HTML') or HERE / '../../../sua-auto-c/index.html').resolve()
CHANNEL = os.environ.get('PW_CHANNEL', 'chrome') or None
OUT = HERE / 'ket-qua'; OUT.mkdir(exist_ok=True)
TEST = OUT / '_test.html'
html = SRC.read_text(encoding='utf-8')
i = html.index('<head>') + 6
TEST.write_text(html[:i] + '<script>' + (HERE / 'mock.js').read_text(encoding='utf-8') + '</script>' + html[i:], encoding='utf-8')

R = []
def ok(name, cond, extra=''):
    R.append(bool(cond)); print(('ĐẠT ' if cond else 'LỖI ') + name + ('' if cond or not extra else ' – ' + str(extra)))

BO_QUA = ('favicon', 'ERR_FILE', 'Failed to load resource', 'version.json', 'CORS policy')   # lỗi do mở bằng file:// , không phải lỗi app

def chay(pw, ten, w, h):
    b = pw.chromium.launch(channel=CHANNEL)
    p = b.new_page(viewport={'width': w, 'height': h})
    errs = []
    p.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    p.on('pageerror', lambda e: errs.append(str(e)))
    p.goto(TEST.as_uri() + '#4')
    p.wait_for_function("typeof D !== 'undefined' && D && D.today", timeout=20000)
    p.wait_for_timeout(1200)
    E = p.evaluate
    mob = w < 920
    nav = '#bnav' if mob else '.tabs'
    def vao(tab):
        E("s => document.querySelector(s).click()", f'{nav} [data-tab="{tab}"]'); p.wait_for_timeout(700)
    ok(f'[{ten}] mở app, có dữ liệu giả', E("!!D.habits.length && ME.name === 'Tuấn Anh'"))
    vao('today')
    ok(f'[{ten}] Hôm nay: có thẻ thói quen', E("document.querySelectorAll('main [data-card]').length >= 5"))
    # tick 1 thói quen: 06 – viết cách rèn, lưu, chấm ✓ dòng 1
    E("OPEN.add('06'); render()"); p.wait_for_timeout(300)
    def bam(sel):   # bấm bằng JS (giao diện vẽ lại liên tục nên chờ 'ổn định' của Playwright dễ kẹt)
        E("s => { const el = document.querySelector(s); el.scrollIntoView({block:'center'}); el.click(); }", sel); p.wait_for_timeout(350)
    bam('[data-card="06"] [data-sug="0"]'); bam('[data-saveplan="06"]'); p.wait_for_timeout(300)
    E("OPEN.add('06'); render()"); p.wait_for_timeout(300)
    bam('[data-card="06"] [data-ck="0"][data-st="1"]')
    ok(f'[{ten}] tick thói quen 06 (dòng 1 ✓): nút sáng + thẻ ghi 1/1', E("!!document.querySelector('[data-card=\"06\"] .sg.g.on') && document.querySelector('[data-card=\"06\"] .hmeta').innerText.includes('1/1')"), E("document.querySelector('[data-card=\"06\"] .hmeta').innerText"))
    vao('ket')
    ok(f'[{ten}] Kết nối mở được', E("tab === 'ket' && !!document.getElementById('ket-hp')"))
    vao('mind')
    ok(f'[{ten}] Tâm trí mở được', E("tab === 'mind' && !!document.querySelector('main').innerText.trim()"))
    ok(f'[{ten}] không tràn ngang trang', E("document.documentElement.scrollWidth <= window.innerWidth + 1"), E("[document.documentElement.scrollWidth, window.innerWidth]"))
    p.screenshot(path=str(OUT / f'{ten}-tam-tri.png'))
    e2 = [e for e in errs if not any(k in e for k in BO_QUA)]
    ok(f'[{ten}] 0 lỗi console', not e2, e2[:3])
    b.close()

with sync_playwright() as pw:
    chay(pw, 'dien-thoai', 390, 844)
    chay(pw, 'may-tinh', 1280, 900)
n = sum(R)
print(f'\nGIAO DIỆN: {n}/{len(R)} đạt')
sys.exit(0 if n == len(R) else 1)
