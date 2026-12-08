#!/bin/bash
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

cd "$(dirname "$0")"

npm ci
npm run build
pm2 startOrReload ecosystem.config.js --env production
