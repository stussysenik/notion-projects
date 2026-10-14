#!/usr/bin/env bash
# Fails when either app has drifted from brand/. Identity consistency is mechanical.
set -uo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
status=0

check() {
  if diff -q "$root/brand/$1" "$2" > /dev/null; then
    echo "  ok   $1 → ${2#"$root/"}"
  else
    echo "  DRIFT $1 → ${2#"$root/"}  (run brand/sync.sh)"
    status=1
  fi
}

echo "identity drift check:"
check tokens.css "$root/notion-craft-editor/src/tokens.css"
check brand.css "$root/notion-craft-editor/src/brand.css"
check tokens.css "$root/notion-ai-workspace/ui/tokens.css"
check brand.css "$root/notion-ai-workspace/ui/brand.css"

exit $status