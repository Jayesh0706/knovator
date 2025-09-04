# Multi-stage, lightweight image for Node.js backend
FROM node:18-alpine AS base
WORKDIR /app

# Install only production deps after installing full for build caching
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY server.js ./

# Run as non-root
USER node
EXPOSE 5000
CMD ["node", "server.js"]
