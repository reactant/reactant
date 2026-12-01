FROM node:24
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY website/package.json website/
RUN pnpm --filter website install --frozen-lockfile
COPY docs docs
COPY packages packages
COPY tsconfig.json globals.d.ts ./
COPY website website
WORKDIR /app/website
EXPOSE 3000 35729
CMD ["pnpm", "start", "--host", "0.0.0.0"]
