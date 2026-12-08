#!/usr/bin/env bash
# shellcheck disable=SC2016 # $names inside single-quoted queries are GraphQL variables
# Create an issue, add it to a ProjectsV2 board and set single-select fields.
# Board calls go through `gh api graphql`, so this works on gh versions without `gh project`.
# Usage: create-issue.sh --host H --repo O/R --title T --body-file F [--label L]... [--assignee A]
#                        [--project N --project-owner O] [--field "Name=Option"]...
set -euo pipefail

host=""; repo=""; title=""; body_file=""; project=""; project_owner=""
labels=(); fields=(); assignee=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --host) host="$2"; shift 2;;
    --repo) repo="$2"; shift 2;;
    --title) title="$2"; shift 2;;
    --body-file) body_file="$2"; shift 2;;
    --label) labels+=("$2"); shift 2;;
    --assignee) assignee="$2"; shift 2;;
    --project) project="$2"; shift 2;;
    --project-owner) project_owner="$2"; shift 2;;
    --field) fields+=("$2"); shift 2;;
    *) echo "unknown arg: $1" >&2; exit 2;;
  esac
done
[[ -n "$repo" && -n "$title" && -n "$body_file" ]] || { echo "need --repo, --title, --body-file" >&2; exit 2; }
[[ "$project" =~ ^[0-9]*$ ]] || { echo "--project must be a number" >&2; exit 2; }
[[ -z "$host" ]] || export GH_HOST="$host"

gh auth status ${host:+--hostname "$host"} >/dev/null 2>&1 || { echo "gh is not authenticated for ${host:-github.com}" >&2; exit 1; }

# Check board prerequisites before creating anything, so a missing tool never leaves an orphan issue.
if [[ -n "$project" ]]; then
  command -v jq >/dev/null 2>&1 || { echo "jq is required for the board step; install it (brew install jq)" >&2; exit 1; }
fi

args=(issue create --repo "$repo" --title "$title" --body-file "$body_file")
for l in ${labels[@]+"${labels[@]}"}; do args+=(--label "$l"); done
[[ -z "$assignee" ]] || args+=(--assignee "$assignee")
url="$(gh "${args[@]}")"
echo "$url"

[[ -n "$project" ]] || exit 0

owner="${project_owner:-${repo%%/*}}"
# The owner can be an organization or a user; ask for both and use whichever resolves.
project_json="$(gh api graphql -F number="$project" -f login="$owner" -f query='
  query($login: String!, $number: Int!) {
    organization(login: $login) { projectV2(number: $number) { ...p } }
    user(login: $login) { projectV2(number: $number) { ...p } }
  }
  fragment p on ProjectV2 {
    id
    fields(first: 100) { nodes { ... on ProjectV2SingleSelectField { id name options { id name } } } }
  }' 2>/dev/null || true)"
project_node="$(jq -c '.data.organization.projectV2 // .data.user.projectV2 // empty' <<<"$project_json")"
if [[ -z "$project_node" ]]; then
  echo "warning: project $project for $owner not found or no access; add issue by hand: $url" >&2
  exit 0
fi
project_id="$(jq -r '.id' <<<"$project_node")"
if ! issue_id="$(gh issue view "$url" --json id --jq '.id')" ||
  ! item_id="$(gh api graphql -f project="$project_id" -f content="$issue_id" -f query='
    mutation($project: ID!, $content: ID!) {
      addProjectV2ItemById(input: {projectId: $project, contentId: $content}) { item { id } }
    }' --jq '.data.addProjectV2ItemById.item.id')"; then
  echo "warning: issue created but not added to project $project; add it by hand: $url" >&2
  exit 0
fi
for f in ${fields[@]+"${fields[@]}"}; do
  name="${f%%=*}"; option="${f#*=}"
  field_id="$(jq -r --arg n "$name" '.fields.nodes[]|select(.name==$n)|.id' <<<"$project_node")"
  option_id="$(jq -r --arg n "$name" --arg o "$option" '.fields.nodes[]|select(.name==$n)|.options[]?|select(.name==$o)|.id' <<<"$project_node")"
  if [[ -z "$field_id" || -z "$option_id" ]]; then
    echo "warning: board field '$name=$option' not found; skipped" >&2; continue
  fi
  gh api graphql -f project="$project_id" -f item="$item_id" -f field="$field_id" -f option="$option_id" -f query='
    mutation($project: ID!, $item: ID!, $field: ID!, $option: String!) {
      updateProjectV2ItemFieldValue(input: {projectId: $project, itemId: $item, fieldId: $field, value: {singleSelectOptionId: $option}}) { projectV2Item { id } }
    }' >/dev/null ||
    echo "warning: could not set board field '$name=$option'; set it by hand: $url" >&2
done
