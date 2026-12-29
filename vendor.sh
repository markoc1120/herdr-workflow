#!/bin/sh
# Fetches the upstream files that three of these mods extend, because a mod cannot import from
# another one. To move to a newer version, change its commit, run this and try the mod.
set -eu
cd "$(dirname "$0")/mods"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

fetch() { # owner/repo, commit
    git init --quiet "$work/$1"
    git -C "$work/$1" fetch --quiet --depth 1 "https://github.com/$1" "$2"
    git -C "$work/$1" checkout --quiet FETCH_HEAD
}

# v0.1.21
fetch herdrdev/herdr-app 4e6c8b3b3a146925aeae9069d4c06d328c2c44a1
from=$work/herdrdev/herdr-app
cp "$from/defaults/mods/sheet-tabs/main.js" workflow-tabs/upstream.js
cp "$from/defaults/mods/sheet-tabs/sidebar.js" "$from/defaults/mods/sheet-tabs/mod.json" workflow-tabs/
cp "$from/LICENSE" workflow-tabs/LICENSE-upstream

# v0.5.33
fetch senna-lang/herdr-agent-usage 0f42163467ff80f463e4596ef536ecc673f7a331
from=$work/senna-lang/herdr-agent-usage
cp "$from/app/mods/agent-usage/main.js" usage-window/upstream.js
cp "$from/app/mods/agent-usage/layout-visibility.js" "$from/app/mods/agent-usage/model.js" usage-window/
cp "$from/LICENSE" usage-window/LICENSE-upstream

fetch stefanoginella/herdr-powertools d744c8aa73a7026c8bec910248c09259a2ffe7b1
from=$work/stefanoginella/herdr-powertools
# Its files can change between versions, so only our main.js stays.
find git-diff -type f ! -name main.js -delete
for file in "$from"/packages/git-diff/mods/git-diff/*; do
    case ${file##*/} in
        *.test.mjs) ;;
        main.js) cp "$file" git-diff/upstream.js ;;
        *) cp "$file" git-diff/ ;;
    esac
done
cp "$from/LICENSE" git-diff/LICENSE-upstream
