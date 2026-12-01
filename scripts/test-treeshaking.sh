#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

run_probe() {
  pnpm --filter "$1^..." run build
  pnpm --filter "$1" test
}

case "${1:-all}" in
  share) run_probe reactant-share-vite-treeshaking ;;
  runtime) run_probe reactant-runtime-vite-treeshaking ;;
  all)
    run_probe reactant-share-vite-treeshaking
    run_probe reactant-runtime-vite-treeshaking
    ;;
  *) echo "Usage: $0 [share|runtime|all]" >&2; exit 1 ;;
esac
