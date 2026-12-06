# syntax=docker/dockerfile:1

FROM node:26-alpine AS builder

WORKDIR /app

ENV CI=true \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0

# pnpm version comes from "packageManager" in package.json.
# Node 25+ no longer bundles Corepack, so install it first.
RUN npm install -g corepack && corepack enable

COPY package.json pnpm-lock.yaml .npmrc ./
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

COPY . .
RUN pnpm build


# adapter-node bundles everything the server needs into build/,
# so the runtime image needs no node_modules at all.
FROM node:26-alpine

WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000

# The app only needs the node binary; drop the bundled package managers (and their CVEs).
RUN apk add --no-cache tini && \
    rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx \
           /usr/local/bin/corepack /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn-*

# Files stay owned by root: the app runs as "node" and cannot modify its own code.
COPY package.json ./
COPY --from=builder /app/build ./build

USER node

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD wget -q --spider http://127.0.0.1:3000/health || exit 1

EXPOSE 3000

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "build/index.js"]
