#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "$0")" && pwd)"
output_dir="$project_dir/dist"
archive="$output_dir/vfx-plus-mobile.zip"

mkdir -p "$output_dir"
rm -f "$archive"
(
    cd "$project_dir"
    zip -qr "$archive" mod.hjson scripts
)

printf 'Created %s\n' "$archive"
