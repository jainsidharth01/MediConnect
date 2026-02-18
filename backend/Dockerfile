# Backend Dockerfile
# Use an official Node LTS image
FROM node:20-alpine AS base

# Set working directory
WORKDIR /app

# Install dependencies first (leverage Docker layer caching)
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; \
    elif [ -f yarn.lock ]; then yarn install --production; \
    elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install --prod; \
    else npm install --omit=dev; fi

# Copy source code
COPY . .

# Expose backend port
EXPOSE 4000

# Environment variables (can be overridden by docker-compose)
ENV NODE_ENV=production \
    PORT=4000

# Start the server
CMD ["npm", "start"]
