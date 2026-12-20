#!/bin/sh
# Naming checks shared by the git hooks and CI.
#   check-names.sh branch <name>   branch must be <type>/<kebab-case>
#   check-names.sh paths           file paths on stdin must be kebab-case

BRANCH_PATTERN='^(feat|fix|docs|refactor|chore)/[a-z0-9]+(-[a-z0-9]+)*$'

case "$1" in
  branch)
    # main and detached HEAD are not feature branches
    case "$2" in main | HEAD) exit 0 ;; esac
    if ! echo "$2" | grep -Eq "$BRANCH_PATTERN"; then
      echo "Invalid branch name: '$2'"
      echo "Use <type>/<kebab-case-name> with type feat, fix, docs, refactor or chore."
      echo "Example: feat/clock-widget-14"
      exit 1
    fi
    ;;
  paths)
    bad=$(
      grep -Ev '^(public/|\.|[A-Z][A-Z0-9_]*\.md$)' |
        awk -F/ '
          {
            for (i = 1; i <= NF; i++) {
              s = $i
              # lowercase kebab-case, optional extensions (next.config.ts, foo.d.ts)
              ok = s ~ /^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+)*$/
              # Next.js routes: [slug], [...slug], (group), @slot, _private
              ok = ok || s ~ /^(\[(\.\.\.)?[a-z0-9-]+\]|\([a-z0-9-]+\)|@[a-z0-9-]+|_[a-z0-9-]+)$/
              if (!ok) { print $0; break }
            }
          }'
    )
    if [ -n "$bad" ]; then
      echo "These paths are not kebab-case:"
      echo "$bad"
      echo "Rename them to lowercase-words-with-hyphens."
      exit 1
    fi
    ;;
  *)
    echo "Usage: check-names.sh branch <name> | paths"
    exit 2
    ;;
esac
