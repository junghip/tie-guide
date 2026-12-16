#!/bin/sh
# Stamp a fresh version on every cross-page link and on the main css/js, so phones
# never keep an old copy (GitHub Pages lets browsers cache HTML for 10 minutes).
# Run before each deploy:  sh tools/bump.sh
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M%S)
sed -i '' -E "s#style\.css(\?v=[0-9]+)?\"#style.css?v=$V\"#; s#app\.js(\?v=[0-9]+)?\"#app.js?v=$V\"#" index.html
sed -i '' -E "s#const NEXT_PAGE = 'buy/(\?v=[0-9]+)?'#const NEXT_PAGE = 'buy/?v=$V'#" app.js
sed -i '' -E "s#href=\"\.\./wipe/(\?v=[0-9]+)?\"#href=\"../wipe/?v=$V\"#g" buy/index.html
sed -i '' -E "s#href=\"\.\./buy/(\?v=[0-9]+)?\"#href=\"../buy/?v=$V\"#g" wipe/index.html
echo "version $V"
