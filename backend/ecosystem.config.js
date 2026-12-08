const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env.deploy') });


const {
  DEPLOY_USER, DEPLOY_HOST, DEPLOY_PATH,
  DEPLOY_REF = 'origin/master', REPO_URL,
} = process.env;

module.exports = {
  apps: [{
    name: 'mesto-backend',
    cwd: __dirname,          
    script: 'dist/app.js',   
    instances: 1,
    autorestart: true,       
    watch: false,
    max_memory_restart: '400M',
  }],

  deploy: {
    production: {
      user: DEPLOY_USER,
      host: DEPLOY_HOST,
      ref: DEPLOY_REF,
      repo: REPO_URL,
      path: DEPLOY_PATH,
      'pre-deploy': `scp ./backend/.env ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/source/backend/.env`,
      'pre-deploy-local': `scp -o StrictHostKeyChecking=accept-new ./backend/.env student@81.26.185.213:/home/student/mesto-deploy/source/backend/.env`,
      'post-deploy': 'cd backend && npm ci && npm run build && pm2 startOrReload ecosystem.config.js --env production',
    },
  },
};
