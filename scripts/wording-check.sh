#!/usr/bin/env bash
# Wording checks from the December 2026 cleanup plan
# (WORDING-CLEANUP-IMPLEMENTATION-PLAN.md). Counts lines in src/ that still use
# the words the new strategy drops. Lines listed in scripts/wording-allow.txt
# (honest limits, code comments, lesson examples) are not counted.
#
#   scripts/wording-check.sh            totals per check
#   scripts/wording-check.sh -v         totals, plus file:line for every hit
#   scripts/wording-check.sh -f FILE..  only these files
#
# A CI gate since step 12 (quality.yml): any line not in the allow-list fails.
set -euo pipefail
cd "$(dirname "$0")/.."

verbose=0
files=(src public/robots.txt index.html)
if [[ "${1:-}" == "-v" ]]; then verbose=1; shift; fi
if [[ "${1:-}" == "-f" ]]; then shift; files=("$@"); fi

allow="scripts/wording-allow.txt"

checks=(
  "daily practice / practise every day|daily practice|practi[cs]e every day"
  "free consultation, demo, class …|\\bfree (consultation|demo|class|trial|session|counselling|consulting|group|english)"
  "cheap / affordable / low cost|\\b(cheap|cheapest|affordable|low[- ]cost)\\b"
  "₹999 (not ₹1,999 or ₹4,999)|(^|[^,0-9])999([^0-9]|\$)"
  "Hindi / Bengali medium|hindi[- ]medium|bengali[- ]medium"
  "worldwide / prices in your currency|worldwide|prices in your currency"
  "fluent in N / in N days|fluent in [0-9]+|in [0-9]+ days"
  "beginner(s)|\\bbeginners?\\b"
  "streak|streak"
  "Basic Spoken English|basic spoken english"
)

total=0
for entry in "${checks[@]}"; do
  label="${entry%%|*}"
  pattern="${entry#*|}"
  hits=$(grep -rnIiE "$pattern" "${files[@]}" --exclude=routeTree.gen.ts --exclude="*.css" 2>/dev/null || true)
  if [[ -f "$allow" && -n "$hits" ]]; then
    # An allow-list line is "path:fixed text"; a hit is dropped when its file
    # matches and the text appears on the hit's line.
    while IFS= read -r rule; do
      [[ -z "$rule" || "$rule" == \#* ]] && continue
      rfile="${rule%%:*}"
      rtext="${rule#*:}"
      hits=$(printf '%s\n' "$hits" | awk -v f="$rfile" -v t="$rtext" \
        'BEGIN{FS=":"} { if ($1 == f && index($0, t) > 0) next; print }')
    done < "$allow"
  fi
  n=$(printf '%s' "$hits" | grep -c . || true)
  total=$((total + n))
  printf '%6d  %s\n' "$n" "$label"
  if [[ $verbose -eq 1 && $n -gt 0 ]]; then
    printf '%s\n' "$hits" | cut -c1-200 | sed 's/^/          /'
  fi
done
printf '%6d  total\n' "$total"
[[ $total -eq 0 ]]
