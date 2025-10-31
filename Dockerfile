# Etapa de build
FROM node:18-alpine AS build
WORKDIR /app

# Copiamos package.json y package-lock.json para instalar deps
COPY package*.json ./

# Instalamos devDependencies necesarias para compilar TS
RUN npm ci

# Copiamos el código fuente
COPY tsconfig.json ./
COPY src ./src

# Compilamos TypeScript
RUN npm run build

# Etapa final: solo producción
FROM node:18-alpine
WORKDIR /app

# Copiamos package.json y package-lock.json
COPY package*.json ./

# Instalamos solo deps de producción
RUN npm ci --omit=dev

# Copiamos los archivos compilados y la DB
COPY --from=build /app/dist ./dist
COPY db.json ./db.json

# Exponemos el puerto
EXPOSE 3000

# Variable de entorno
ENV NODE_ENV=production

# Comando por defecto
CMD ["node", "dist/server.js"]
