FROM node:18-alpine
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY . ./

ENV NODE_ENV development

EXPOSE 3000
ENV PORT 3000

RUN  npm install

CMD ["npm", "run", "dev"]