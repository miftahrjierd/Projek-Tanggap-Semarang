# Multi-stage Dockerfile untuk Tanggap Semarang (Node 22+, SQLite bawaan)
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY client/package.json ./client/
COPY server/package.json ./server/
COPY shared/package.json ./shared/
RUN npm ci

COPY client ./client
COPY server ./server
COPY shared ./shared
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000

COPY package.json package-lock.json ./
COPY client/package.json ./client/
COPY server/package.json ./server/
COPY shared/package.json ./shared/
RUN npm ci --omit=dev -w server

COPY server ./server
COPY shared ./shared
COPY --from=builder /app/client/dist ./client/dist

# Pastikan direktori data SQLite & unggahan selalu ada dan dapat ditulis.
RUN mkdir -p /app/server/data /app/server/uploads && chmod -R 777 /app/server/data /app/server/uploads

EXPOSE 4000
CMD ["npm", "start"]
