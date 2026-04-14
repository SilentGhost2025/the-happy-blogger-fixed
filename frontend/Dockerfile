# ──────────────────────────────────────────
# Build stage
# Context: repo root (set by docker-compose)
# ──────────────────────────────────────────
FROM node:20-alpine AS build
WORKDIR /app

# Copy dependency manifests from repo root
COPY package.json package-lock.json ./
RUN npm ci

# Copy all source files (backend/ excluded via .dockerignore)
COPY . .

# Inject API URL at build time — defaults to /api so nginx proxies it
ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# ──────────────────────────────────────────
# Production stage — serve with nginx
# ──────────────────────────────────────────
FROM nginx:alpine

# nginx.conf path is relative to the repo root build context
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
