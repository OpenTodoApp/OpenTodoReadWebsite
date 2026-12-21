# The OpenTodo Read website: built with Astro, served by nginx, as OpenTodo's website.
# Coolify: build pack Dockerfile, base directory /, port 80, domain https://read.open-todo.app. No variables.

# 1. Build the static pages.
FROM node:22-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm run check:dist

# 2. Serve them.
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist/ /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
