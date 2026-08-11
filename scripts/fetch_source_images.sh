#!/bin/zsh
set -euo pipefail

# Download only the article-body images from the five user-provided posts.
# Existing non-empty files are retained; failed requests never replace assets.
repo_root="${0:A:h:h}"
asset_dir="$repo_root/docs/assets/milkyway"
mkdir -p "$asset_dir"

post_ids=(1572555 1617429 1707153 1707519 1709656)

for post_id in "${post_ids[@]}"; do
  page_file="${TMPDIR:-/tmp}/milkyway_post_${post_id}.html"
  url_file="${TMPDIR:-/tmp}/milkyway_post_${post_id}.urls"
  curl -L --fail --silent --show-error \
    "https://m.dcinside.com/board/digitalpicture/${post_id}" \
    -o "$page_file"

  awk '/<div class="writing_view_box">/{found=1; next} found && /dcimg1\.dcinside\.com/{print; exit}' "$page_file" |
    perl -ne 'while(/<img\b(.*?)>/g){$t=$1; if($t=~/data-original="([^"]*dcimg1[^"]*)"/ || $t=~/src="([^"]*dcimg1[^"]*)"/){print "$1\n"}}' > "$url_file"

  image_index=1
  while IFS= read -r image_url; do
    output_file="$asset_dir/${post_id}-$(printf '%02d' "$image_index").jpg"
    temp_file="${output_file}.part"
    if [[ ! -s "$output_file" ]]; then
      curl -L --fail --silent --show-error \
        --referer "https://gall.dcinside.com/" \
        "$image_url" \
        -o "$temp_file"
      mv "$temp_file" "$output_file"
    fi
    image_index=$((image_index + 1))
  done < "$url_file"

  print "${post_id}: $((image_index - 1)) images ready"
done
