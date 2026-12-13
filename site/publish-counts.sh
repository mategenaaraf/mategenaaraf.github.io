#!/usr/bin/env bash
# نشر آمن للعدّادات — شغّله قبل أي كوميت/دفع فيه حكايات أو أدوات أو بنوك جديدة.
#
#   bash site/publish-counts.sh
#   git commit -m "..."      # counts-data.js هيكون مرحّل (staged) خلاص
#   git push
#
# المولّد بيحسب: الأدوات (كروت الأدوات) + الحكايات (بلوكات الفيديو في صفحة
# الحكايات + الحكايات المسموعة المستقلة اللي ليها كارت زي fil.html) + بنوك
# الأسئلة والبنك الشرعي. لو مفيش node، religionBank هيطلع 0 — شغّله على جهاز
# فيه node (زي ما بيحصل في CI).
set -euo pipefail
cd "$(dirname "$0")/.."

command -v python3 >/dev/null || { echo "محتاج python3 على PATH"; exit 1; }
command -v node >/dev/null || echo "تحذير: مفيش node — religionBank هيطلع 0، والـCI هيفشل. شغّله على جهاز فيه node."

before="$(cat site/counts-data.js 2>/dev/null || true)"
python3 site/_gen-counts.py
after="$(cat site/counts-data.js)"
git add site/counts-data.js

if [ "$before" = "$after" ]; then
  echo "العدّادات زي ما هي — counts-data.js متطابق (ومرحّل برضه)."
else
  echo "counts-data.js اتغيّر ومرحّل — كمّل الكوميت."
fi
echo
echo "الخطوة اللي بعدها:  git commit -m \"...\"   ثم   git push"
