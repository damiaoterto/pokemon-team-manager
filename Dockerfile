FROM node:25-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY ./ ./

RUN npm run build

FROM node:25-alpine

WORKDIR /app

RUN apk add --no-cache dumb-init

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

COPY --chown=node:node --from=builder /app/dist /app/dist
COPY --chown=node:node --from=builder /app/package*.json /app

RUN chown -R node:node /app
RUN npm ci --omit=dev --ignore-scripts

USER node

CMD ["node", "dist/main"]