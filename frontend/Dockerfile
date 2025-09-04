# Multi-stage build for React
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY public ./public
COPY src ./src
RUN npm run build

# Serve using Nginx
FROM nginx:1.25-alpine
COPY --from=builder /app/build /usr/share/nginx/html
# minimal nginx defaults already serve static site
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
