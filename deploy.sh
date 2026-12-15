#!/usr/bin/env bash
set -euo pipefail

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

APP_DIR="$HOME/apps/schoolos"
BRANCH="main"

main() {
    cd "$APP_DIR"

    # Prevent two deploys (or two builds) from running at once
    exec 9>/tmp/schoolos-deploy.lock
    flock -n 9 || { echo "Another deploy is already running."; exit 1; }

    echo "==> Pulling latest code"
    git fetch origin "$BRANCH"
    git reset --hard "origin/$BRANCH"

    echo "==> Installing dependencies"
    pnpm install --frozen-lockfile

    echo "==> Generating Prisma client"
    (cd backend && pnpm exec prisma generate --config prisma7.config.ts)

    # Optional: apply database changes with  RUN_DB=1 ./deploy.sh
    if [ "${RUN_DB:-0}" = "1" ]; then
    echo "==> Applying database changes"
    (cd backend && pnpm exec prisma migrate deploy --config prisma7.config.ts)
    fi

    echo "==> Building backend"
    (cd backend && rm -rf dist tsconfig.build.tsbuildinfo && pnpm build)
    test -f backend/dist/main.js || { echo "backend/dist/main.js missing, aborting"; exit 1; }

    echo "==> Building frontend"
    (cd frontend && rm -rf .next && pnpm build)

    echo "==> Restarting apps"
    pm2 startOrReload ecosystem.config.js --update-env
    pm2 save

    echo "==> Status"
    pm2 status
    echo "Deploy finished."
}
main "$@"
