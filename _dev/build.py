"""从 loader.tpl.js 生成四条加载器正则 JSON。

入口：改 _dev/loader.tpl.js，再运行本脚本：
    python _dev/build.py
幂等：已有 JSON 的 id 会被保留，重复运行不会改变酒馆里的条目 id。
"""
import json
import os
import subprocess
import uuid

DEV = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(DEV)
TPL = open(os.path.join(DEV, 'loader.tpl.js'), encoding='utf-8').read()
HOST = 'https://testingcf.jsdelivr.net/gh/Challenge-again/tavern-statusbar-cdn@main'
SHARE = ''

SYNC_TAIL = """  var text = '';
  try {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', SRC, false);
    xhr.send(null);
    if (xhr.status === 200 || xhr.status === 0) text = xhr.responseText;
  } catch (e) { text = ''; }
  if (text) inject(text); else viaFetch();"""

ASYNC_TAIL = '  viaFetch();'

# 文件名, scriptName, 指向页面路径('/index.html' = 原版), 加载模式
SPECS = [
    ('regex-状态栏-CDN-同步.json', '状态栏-CDN-同步', '/index.html', SYNC_TAIL),
    ('regex-状态栏-CDN-异步.json', '状态栏-CDN-异步', '/index.html', ASYNC_TAIL),
    ('regex-状态栏-CDN-权欲权柄版-薄加载器.json', '状态栏-CDN-权欲权柄版（薄）', '/index-pa.html', ASYNC_TAIL),
    ('regex-状态栏-CDN-体液文书版-薄加载器.json', '状态栏-CDN-体液文书版（薄）', '/index-ba.html', ASYNC_TAIL),
]


def existing_id(path):
    if os.path.exists(path):
        try:
            return json.load(open(path, encoding='utf-8')).get('id') or str(uuid.uuid4())
        except Exception:
            pass
    return str(uuid.uuid4())


def main():
    for fname, name, path, tail in SPECS:
        path_json = os.path.join(ROOT, fname)
        src = HOST + path + SHARE
        js = TPL.replace('__SRC__', src).replace('__MODE__', tail).strip()

        chk = os.path.join(DEV, '_check.js')
        open(chk, 'w', encoding='utf-8').write(js)
        r = subprocess.run(['node', '--check', chk], capture_output=True, text=True)
        assert r.returncode == 0, f'{fname}: {r.stderr}'

        old_replace = None
        if os.path.exists(path_json):
            old_replace = json.load(open(path_json, encoding='utf-8')).get('replaceString')

        doc = {
            'id': existing_id(path_json),
            'scriptName': name,
            'findRegex': '<StatusPlaceHolderImpl/>',
            'replaceString': '```html\n<body>\n<script>\n' + js + '\n</script>\n</body>\n```',
            'trimStrings': [],
            'placement': [2],
            'disabled': False,
            'markdownOnly': True,
            'promptOnly': False,
            'runOnEdit': False,
            'substituteRegex': 0,
            'minDepth': None,
            'maxDepth': None,
        }
        json.dump(doc, open(path_json, 'w', encoding='utf-8'), ensure_ascii=False, indent=4)
        print(f'{fname}: {len(doc["replaceString"])} chars, id={doc["id"]}, '
              f'changed={"no" if old_replace == doc["replaceString"] else "yes"}')

    os.remove(chk)


if __name__ == '__main__':
    main()
