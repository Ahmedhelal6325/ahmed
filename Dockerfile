# Multi-stage build for React/Vite e-commerce store
# Built with Vite + React + TypeScript + shadcn-ui

# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files for dependency installation
COPY package*.json ./

# Install dependencies (using ci for clean install)
RUN npm ci --silent

# Copy source code and configuration files
COPY . .

# Build the application for production
# This creates optimized static files in /app/dist
RUN npm run build

# Production stage - lightweight nginx server
FROM nginx:alpine

# Copy custom nginx configuration for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 8080 (matching the dev server port)
EXPOSE 8080

# Add healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8080/health || exit 1

# Start nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
