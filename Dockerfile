FROM node:20-alpine
WORKDIR /app
COPY . .
EXPOSE 7400
ENV LAB_PORT=7400
CMD ["node", "server.mjs"]
