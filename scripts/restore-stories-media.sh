#!/usr/bin/env bash
# استرجاع أي فيديو حكاية من تاريخ git بعد نقله لكلاودفلير.
# الاستخدام: scripts/restore-stories-media.sh <اسم-الملف.mp4> [مجلد-الإخراج]
# مثال:      scripts/restore-stories-media.sh ep42-el-bab-el-mo2fal.mp4
#            scripts/restore-stories-media.sh ep42-el-bab-el-mo2fal.mp4 /tmp/out
set -euo pipefail
name="${1:?الاستخدام: restore-stories-media.sh <file.mp4> [outdir]}"
out="${2:-site/stories/media}"
path="site/stories/media/$name"
manifest="$(dirname "$0")/../stories-media-sha256.txt"
[ -f "$manifest" ] || manifest="stories-media-sha256.txt"
want=$(awk -F'\t' -v n="$name" '$1==n{print $3}' "$manifest")
[ -n "$want" ] || { echo "✗ $name مش موجود في المانيفست"; exit 2; }
commit=$(git log -1 --format=%H -- "$path")
[ -n "$commit" ] || { echo "✗ مفيش تاريخ لـ $path"; exit 2; }
rev="$commit"
git cat-file -e "$commit:$path" 2>/dev/null || rev="$commit^"
mkdir -p "$out"
git cat-file blob "$rev:$path" > "$out/$name"
got=$(sha256sum "$out/$name" | cut -d' ' -f1)
if [ "$got" = "$want" ]; then
  echo "✓ $name رجع من $rev → $out/$name · sha256 $got"
else
  echo "✗ بصمة مختلفة: متوقع $want · طلع $got"; exit 1
fi
