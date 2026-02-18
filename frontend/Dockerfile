# Frontend Dockerfile
# Multi-stage build: build static assets, then serve with a lightweight web server

# 1) Builder stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN if [ -f package-lock.json ]; then npm ci; \
    elif [ -f yarn.lock ]; then yarn install; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install; \
    else npm install; fi
COPY . .
# Build with Vite
ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}
RUN npm run build

# 2) Runtime stage - serve built files
FROM nginx:alpine AS runtime
# Copy built assets to nginx html directory
COPY --from=builder /app/dist /usr/share/nginx/html
# Provide a default nginx config that supports client-side routing
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
