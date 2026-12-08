#!/bin/bash
export NVM_DIR="\$HOME/.nvm"
source "\$NVM_DIR/nvm.sh"

cd "$(dirname "$0")"


export NODE_OPTIONS=--openssl-legacy-provider

npm ci
npm run build

sudo cp -r build/* /var/www/mesto-frontend/
