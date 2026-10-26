#!/bin/bash
# 双击我 = 把本地改动推到 GitHub，剩下的交给 Actions（它自己构建 + 发布）。
# 约 1 分钟后 https://rockeyld.github.io/Dragon-Studio/ 更新。
# 注意：这个脚本不做本地构建，也不需要 token —— 认证走 ~/.ssh 里的 deploy key。

cd "$(dirname "$0")" || {
  echo "进不去项目文件夹（可能是系统没给终端访问桌面的权限）。"
  read -n 1 -s -r -p "按任意键关闭"
  exit 1
}

echo "Dragon Studio · 发布到 GitHub"
echo "─────────────────────────────"

CHANGED=$(git status --porcelain)
if [ -z "$CHANGED" ]; then
  echo "没有新改动，直接把当前分支推上去。"
else
  echo "发现改动："
  echo "$CHANGED" | head -20
  echo ""
  git add -A
  git commit -q -m "update: $(date '+%Y-%m-%d %H:%M')" || {
    echo "提交失败。"
    read -n 1 -s -r -p "按任意键关闭"
    exit 1
  }
  echo "已提交。"
fi

echo "正在推送到 GitHub…"
if git push origin main; then
  echo ""
  echo "推送完成。"
  echo "Actions 会自己构建发布，约 1 分钟后看："
  echo "https://rockeyld.github.io/Dragon-Studio/"
  echo ""
  echo "查看构建进度：https://github.com/RockeyLD/Dragon-Studio/actions"
else
  echo ""
  echo "推送失败。常见原因：SSH 密钥失效或被删（仓库 Settings → Deploy keys）。"
fi

read -n 1 -s -r -p "按任意键关闭窗口"
