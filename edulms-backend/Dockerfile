FROM node:24-alpine AS base
RUN mkdir -p /app && chown node:node /app
WORKDIR /app
USER node
COPY --chown=node:node package*.json ./

FROM base AS dev
RUN npm ci
COPY --chown=node:node . .
EXPOSE 5000
CMD ["npm", "run", "dev"]

FROM base AS production
RUN npm ci --omit=dev
COPY --chown=node:node . .
EXPOSE 5000
CMD ["npm", "start"]
