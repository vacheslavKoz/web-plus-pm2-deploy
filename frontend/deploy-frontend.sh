#!/bin/bash
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

cd "$(dirname "$0")"

npm ci
npm run build

# копируем собранную статику туда, откуда её раздаёт nginx
sudo cp -r build/* /var/www/mesto-frontend/
