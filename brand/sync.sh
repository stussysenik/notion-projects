#!/usr/bin/env bash
# Copies the identity into both apps. One source of truth: brand/.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"

cp "$root/brand/tokens.css" "$root/notion-craft-editor/src/tokens.css"
cp "$root/brand/brand.css" "$root/notion-craft-editor/src/brand.css"
cp "$root/brand/tokens.css" "$root/notion-ai-workspace/ui/tokens.css"
cp "$root/brand/brand.css" "$root/notion-ai-workspace/ui/brand.css"

echo "identity synced into both apps"