FROM node:24
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile
WORKDIR /app/website
EXPOSE 3000 35729
CMD ["pnpm", "start", "--host", "0.0.0.0"]
