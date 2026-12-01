FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production \
    PORT=9000 \
    DATA_DIR=/app/data \
    TZ=Asia/Shanghai

# 依赖层：只依赖 package.json / package-lock.json，两者发版不变 → 这一层长期复用
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund \
 && npm cache clean --force \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

# 版本层：单独一行文件，发版只改它，重启无需重拉依赖
COPY VERSION ./

# 代码层：每次发版变化的就是这三层
COPY server.js ./
COPY src ./src
COPY web ./web

RUN mkdir -p /app/data/files
VOLUME /app/data
EXPOSE 9000
CMD ["node", "server.js"]
