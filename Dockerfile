FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
RUN mkdir -p /app/data/resumes && chown -R node:node /app/data
USER node
EXPOSE 3443
CMD ["node", "server.js"]
