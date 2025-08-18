FROM node:20-alpine
RUN corepack enable && corepack prepare pnpm@9.6.0 --activate
WORKDIR /app
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install
COPY . .
EXPOSE 5173
CMD ["pnpm","dev","--host"]
