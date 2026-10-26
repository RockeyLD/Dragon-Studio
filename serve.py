#!/usr/bin/env python3
"""
本地预览 —— 把 dist/ 挂到 /Dragon-Studio 前缀下，模拟 GitHub Pages 的路径。

为什么需要它：站点的 base 是 /Dragon-Studio/，直接双击 dist/index.html
（file:// 协议）会因为绝对路径拿不到资源而白屏。

用法：
    python3 serve.py            # 默认 4321 端口
    python3 serve.py 8080       # 换端口

然后浏览器打开 http://localhost:4321/Dragon-Studio/
改了源码要重新出包：npm run build，再刷新页面。
"""

import http.server
import os
import socketserver
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, 'dist')
BASE = '/Dragon-Studio'
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 4321


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def translate_path(self, path):
        clean = path.split('?', 1)[0].split('#', 1)[0]
        if clean == BASE or clean.startswith(BASE + '/'):
            clean = clean[len(BASE):] or '/'
        return super().translate_path(clean)

    def send_head(self):
        clean = self.path.split('?', 1)[0].split('#', 1)[0]
        if not (clean == BASE or clean.startswith(BASE + '/')):
            self.send_error(404, 'Use %s/ as the root' % BASE)
            return None
        return super().send_head()

    def log_message(self, fmt, *args):
        sys.stderr.write('  %s\n' % (fmt % args))


if __name__ == '__main__':
    if not os.path.isdir(ROOT):
        sys.exit('dist/ 不存在，先跑 npm run build')
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(('127.0.0.1', PORT), Handler) as httpd:
        print('Dragon Studio → http://localhost:%d%s/' % (PORT, BASE))
        print('目录：%s' % ROOT)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\n已停止')
