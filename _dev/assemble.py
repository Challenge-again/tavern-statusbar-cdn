"""把基础卡片 index.html 与补丁脚本合成独立页面。

入口：改 _dev/patches/*.js，再运行本脚本：
    python _dev/assemble.py
产出：index-pa.html（权欲权柄版）、index-ba.html（体液文书版）。
基线 index.html 本身不由本脚本改写。
"""
import os

DEV = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(DEV)
BASE = os.path.join(ROOT, 'index.html')

# key, 输出文件, 补丁文件, 初始化函数, 注释标题, console 前缀
PATCHES = [
    ('pa', 'index-pa.html', 'pa.js', 'initPowerAuthority',
     '权欲权柄版：金手指积分系统（叠加层，不改动基础卡片）', '权欲权柄'),
    ('ba', 'index-ba.html', 'ba.js', 'initBodyArchive',
     '体液文书版：叠加层，不改动基础卡片', '体液文书'),
]

PATCH_TPL = (
    '\n<script>\n'
    '/* __COMMENT__ */\n'
    '(function () {\n'
    '__FN__\n'
    '\n'
    '  function boot() {\n'
    '    try { __INIT__(document.body); }\n'
    "    catch (e) { if (window.console) console.error('[__TAG__] 初始化失败', e); }\n"
    '  }\n'
    "  if (document.readyState === 'loading') {\n"
    "    document.addEventListener('DOMContentLoaded', boot);\n"
    '  } else {\n'
    '    boot();\n'
    '  }\n'
    '})();\n'
    '</script>\n'
)


def main():
    base = open(BASE, encoding='utf-8').read()
    k = base.rfind('</body>')
    assert k > 0, 'index.html 缺少 </body>'
    assert base.rstrip().endswith('</html>')

    for key, out_name, patch_file, init_fn, comment, tag in PATCHES:
        fn = open(os.path.join(DEV, 'patches', patch_file), encoding='utf-8').read().rstrip()
        patch = (PATCH_TPL
                 .replace('__COMMENT__', comment)
                 .replace('__FN__', fn)
                 .replace('__INIT__', init_fn)
                 .replace('__TAG__', tag))
        out = base[:k] + patch + base[k:]
        out_path = os.path.join(ROOT, out_name)
        old = open(out_path, encoding='utf-8').read() if os.path.exists(out_path) else None
        open(out_path, 'w', encoding='utf-8', newline='\n').write(out)
        print(f'{out_name}: {len(out)} chars, size={os.path.getsize(out_path)}, '
              f'changed={"no" if old == out else "yes"}')


if __name__ == '__main__':
    main()
