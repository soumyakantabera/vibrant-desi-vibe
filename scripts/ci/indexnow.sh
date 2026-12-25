#!/usr/bin/env bash
# Tells Bing, Yandex and every other IndexNow engine which URLs changed. Run
# twice by .github/workflows/deploy.yml:
#   indexnow.sh changed   before the deploy: compares the new build with the
#                         live site and writes the list of changed URLs
#   indexnow.sh           after the deploy: sends that list
# Only pages whose <lastmod> in the sitemap changed (or that are new) are sent,
# plus redirects that are new or point somewhere new. To push a page by hand,
# or the whole sitemap, run the "Push URLs to IndexNow" workflow.
# Never fails the deploy: a failed endpoint is a warning, and the others are
# still tried.
set -euo pipefail
cd "$(dirname "$0")/../.."

site="https://www.learnwithsmile.app"
# Where the live copy is read from. Only tests set this.
live="${INDEXNOW_LIVE:-$site}"
key="learnwithsmile-indexnow-2026"
list="dist-prerender/indexnow-urls.txt"

# "address date" for each page in a sitemap; the date is "-" when it has none.
page_dates() {
  grep -oE '<loc>[^<]+|<lastmod>[^<]+' \
    | awk -F'>' '/^<loc/ { if (u) print u, d; u = $2; d = "-" } /^<lastmod/ { d = $2 } END { if (u) print u, d }' \
    | sort -u
}

if [ "${1:-}" = "changed" ]; then
  rm -f "$list"
  old=$(mktemp)
  if ! curl --fail --retry 2 --max-time 30 -sS "$live/sitemap.xml" -o "$old" \
    || ! grep -q '<loc>' "$old"; then
    echo "::warning::Could not read the live sitemap, so no list of changed pages. Run the IndexNow workflow by hand after the deploy"
    exit 0
  fi
  {
    comm -13 <(page_dates < "$old") <(page_dates < dist/sitemap.xml) | cut -d' ' -f1
    # Old URLs that now redirect (scripts/prerender.mjs), so Bing sees the move.
    # One already live with the same target was sent when it was new.
    while read -r url; do
      path="${url#"$site"}"
      if ! curl --fail --retry 2 --max-time 30 -sS "$live$path" 2>/dev/null \
        | cmp -s - "dist$path.html"; then
        echo "$url"
      fi
    done < dist-prerender/redirected-urls.txt
  } > "$list.new"
  mv "$list.new" "$list"
  echo "$(wc -l < "$list") changed URLs to send after the deploy:"
  cat "$list"
  exit 0
fi

if [ ! -f "$list" ]; then
  echo "::warning::No list of changed URLs, nothing sent to IndexNow. Run the IndexNow workflow by hand"
  exit 0
fi
if [ ! -s "$list" ]; then
  echo "No page changed its date and no redirect is new: nothing to send"
  exit 0
fi
payload=$(jq -R . < "$list" | jq -s \
  --arg host "www.learnwithsmile.app" \
  --arg key "$key" \
  --arg keyLocation "$site/$key.txt" \
  '{host: $host, key: $key, keyLocation: $keyLocation, urlList: .}')
echo "Submitting $(wc -l < "$list") URLs to IndexNow"
# api.indexnow.org shares with every participating engine; Bing and
# Yandex are also called directly so one slow relay cannot drop the push.
# Each endpoint is tried on its own: under `set -e` a failed relay used
# to end the loop before Bing and Yandex were ever called.
ok=0
for endpoint in https://api.indexnow.org/indexnow https://www.bing.com/indexnow https://yandex.com/indexnow; do
  echo "POST $endpoint"
  if curl --fail-with-body --retry 2 --max-time 30 -sS \
    -H 'Content-Type: application/json; charset=utf-8' \
    -d "$payload" \
    "$endpoint"; then
    ok=$((ok + 1))
  else
    echo "::warning::IndexNow push to $endpoint failed"
  fi
  echo
done
echo "IndexNow accepted by $ok of 3 endpoints"
if [ "$ok" -eq 0 ]; then
  echo "::warning::No IndexNow endpoint accepted the push — run the IndexNow workflow by hand"
fi
# Google retired the sitemap ping endpoint in 2023 (it returns 404) and
# does not take IndexNow. Google recrawls from sitemap.xml lastmod and
# robots.txt; request indexing for a brand-new URL in Search Console.
