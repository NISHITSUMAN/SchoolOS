FROM node:24-bookworm-slim AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.17.1 --activate
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates g++ make openssl python3 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /workspace

FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY frontend/package.json frontend/package.json
COPY backend/package.json backend/package.json
RUN pnpm install --frozen-lockfile --filter backend...

FROM dependencies AS build

COPY backend backend
RUN pnpm --filter backend exec prisma generate --schema prisma/schema.prisma
RUN pnpm --filter backend build

FROM base AS production-dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY frontend/package.json frontend/package.json
COPY backend/package.json backend/package.json
RUN pnpm install --prod --frozen-lockfile --filter backend

FROM node:24-bookworm-slim AS runtime

ENV NODE_ENV=production
ENV PORT=4000

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates libstdc++6 openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=production-dependencies --chown=node:node /workspace/node_modules ./node_modules
COPY --from=production-dependencies --chown=node:node /workspace/backend/node_modules ./backend/node_modules
COPY --from=production-dependencies --chown=node:node /workspace/backend/package.json ./backend/package.json
COPY --from=build --chown=node:node /workspace/backend/dist ./backend/dist
COPY --from=build --chown=node:node /workspace/backend/generated/prisma ./backend/generated/prisma

WORKDIR /app/backend
USER node
EXPOSE 4000
CMD ["node", "dist/main"]
