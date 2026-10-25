#!/usr/bin/env bash
# Runs install → typecheck → lint → test → build and prints a PASS/FAIL summary.
# Usage: scripts/verify.sh [--skip-build] [--skip-install]
# Exit code is non-zero if any non-skipped stage fails.
set -u
cd "$(dirname "$0")/.."

SKIP_BUILD=0; SKIP_INSTALL=0
for a in "$@"; do
  case "$a" in
    --skip-build) SKIP_BUILD=1 ;;
    --skip-install) SKIP_INSTALL=1 ;;
  esac
done

LOG_DIR="${VERIFY_LOG_DIR:-.verify-logs}"
mkdir -p "$LOG_DIR"
declare -a NAMES STATUSES
FAILED=0

run_stage() {
  local name="$1"; shift
  local log="$LOG_DIR/$name.log"
  echo "▶ $name: $*"
  if "$@" >"$log" 2>&1; then
    NAMES+=("$name"); STATUSES+=("PASS")
  else
    NAMES+=("$name"); STATUSES+=("FAIL"); FAILED=1
    echo "  ✖ $name failed — last 40 lines of $log:"
    tail -40 "$log" | sed 's/^/    /'
  fi
}
skip_stage() { NAMES+=("$1"); STATUSES+=("SKIPPED"); }

# lint: fail only on errors (warnings are tolerated; baseline has 4 warnings)
lint_cmd() { pnpm exec eslint . --max-warnings=-1; }

if [ "$SKIP_INSTALL" = 1 ]; then skip_stage install; else run_stage install pnpm install --frozen-lockfile; fi
run_stage typecheck pnpm exec tsc --noEmit
run_stage lint lint_cmd
if node -e 'const s=require("./package.json").scripts||{}; process.exit(s.test?0:1)'; then
  run_stage test pnpm test
else
  skip_stage test
fi
if [ "$SKIP_BUILD" = 1 ]; then skip_stage build; else run_stage build pnpm build; fi

echo
echo "==================== VERIFY SUMMARY ===================="
for i in "${!NAMES[@]}"; do printf "  %-10s %s\n" "${NAMES[$i]}" "${STATUSES[$i]}"; done
echo "========================================================"
[ "$FAILED" = 0 ] && echo "RESULT: PASS" || echo "RESULT: FAIL"
exit $FAILED
