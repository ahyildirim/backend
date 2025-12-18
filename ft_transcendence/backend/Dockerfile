# Hafif bir Node.js imajı seç
FROM node:20-alpine

# Uygulama dizinini oluştur
WORKDIR /usr/src/app

RUN apk add --no-cache \
  python3 \
  make \
  g++ \
  sqlite

# Bağımlılıkları kopyala ve yükle
COPY package*.json ./
RUN npm install

# Uygulama kodunu kopyala
COPY . .

# Uygulamanın çalışacağı portu dışarı aç (Fastify portunla aynı olmalı)
EXPOSE 3000

# Uygulamayı başlat
CMD ["npm", "run", "dev"]