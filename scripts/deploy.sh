#!/bin/sh
# Run on the web server to publish the latest main.
set -e
cd "$(dirname "$0")/.."
git pull --ff-only
npm ci
npm run build
chown www-data:www-data public/news.json dist/news.json
