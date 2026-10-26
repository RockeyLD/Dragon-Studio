#!/bin/bash
# 双击我就能打开本地预览。
# 只做一件事：把已经出好的包用本地服务挂起来，然后打开浏览器。
# 想重新出包：终端里跑 npm run build，或者双击「重新出包并打开.command」。
# 按 Ctrl+C 或关掉这个窗口 = 服务停止。

cd "$(dirname "$0")" || {
  echo "进不去项目文件夹（可能是系统没给终端访问桌面的权限）。"
  read -n 1 -s -r -p "按任意键关闭"
  exit 1
}

find_py() {
  for p in \
    "$HOME/.workbuddy/binaries/python/versions/3.13.12/bin/python3" \
    "/opt/homebrew/bin/python3" \
    "/usr/local/bin/python3" \
    "/usr/bin/python3"
  do
    [ -x "$p" ] && { echo "$p"; return 0; }
  done
  return 1
}

PY="$(find_py)"
[ -n "$PY" ] || { echo "找不到 python3。"; read -n 1 -s -r -p "按任意键关闭"; exit 1; }

[ -f dist/index.html ] || {
  echo "还没有 dist/，先在终端跑一次 npm run build。"
  read -n 1 -s -r -p "按任意键关闭"
  exit 1
}

PORT=4321
while lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; do
  PORT=$((PORT + 1))
done

URL="http://localhost:$PORT/Dragon-Studio/"

echo "Dragon Studio · 本地预览"
echo "─────────────────────────────"
echo "地址：$URL"
echo ""
echo "这个窗口关掉，网址立刻失效。线上版不受影响。"
echo ""

( sleep 1.2; open "$URL" ) &
"$PY" serve.py "$PORT"

echo ""
echo "服务已停止。"
