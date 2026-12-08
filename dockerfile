
# Stage 1: Base dependencies
FROM node:22-alpine AS deps

WORKDIR /app

# Stage 2: Install dependencies
COPY package*.json ./

RUN npm ci --omit=dev

# Stage 3: Build application
FROM node:22-alpine AS runner

WORKDIR /app

# Copy installed dependencies
COPY --from=deps /app/node_modules ./node_modules

# Copy application source code
COPY . .

# Set environment
ENV NODE_ENV=production

# Application port
ENV PORT=20000

# Run as non-root user
USER node

# Expose application port
EXPOSE 20000

# Start application
CMD ["node", "server.js"]
