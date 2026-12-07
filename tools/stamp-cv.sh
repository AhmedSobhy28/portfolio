#!/usr/bin/env bash
# Re-stamp every link to the CV with a short hash of the PDF.
#
# The path /Ahmed_Sobhy_CV.pdf is printed on the CV itself, so it can never change.
# A browser that opened it once may still hold a copy, so every link on the site
# carries ?v=<first 8 characters of the file's sha256>. The query is part of the
# URL the browser caches under, so a new PDF gets a new URL and the old copy can
# never be served again.
#
# Run this after replacing Ahmed_Sobhy_CV.pdf:  bash tools/stamp-cv.sh
set -euo pipefail
cd "$(dirname "$0")/.."

ver="${1:-}"
if [ -z "$ver" ]; then
  if [ ! -f Ahmed_Sobhy_CV.pdf ]; then
    echo "Ahmed_Sobhy_CV.pdf is not here; pass the version as an argument" >&2
    exit 1
  fi
  ver="$(sha256sum Ahmed_Sobhy_CV.pdf | cut -c1-8)"
fi

for f in index.html contact.html dashboard.html backlog.html 404.html; do
  [ -f "$f" ] || continue
  sed -i -E "s#(Ahmed_Sobhy_CV\.pdf)(\?v=[0-9a-f]+)?#\1?v=${ver}#g" "$f"
done

echo "CV links stamped with v=${ver}"
