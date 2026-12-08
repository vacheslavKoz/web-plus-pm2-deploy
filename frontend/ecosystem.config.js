const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env.deploy') });


const {
  DEPLOY_USER, DEPLOY_HOST, DEPLOY_PATH,
  DEPLOY_REF = 'origin/master', REPO_URL,
} = process.env;

module.exports = {
  apps: [], 

  deploy: {
    production: {
      user: DEPLOY_USER,
      host: DEPLOY_HOST,
      ref: DEPLOY_REF,
      repo: REPO_URL,
      path: DEPLOY_PATH,
      'post-deploy': 'cd frontend && npm ci && npm run build',
      'pre-deploy-local': `scp -o StrictHostKeyChecking=accept-new ./backend/.env student@81.26.185.213:/home/student/mesto-deploy/source/backend/.env`,
    },
  },
};
