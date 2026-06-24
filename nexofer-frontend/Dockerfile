# --- Etapa 1: Compilación ---
FROM node:20-alpine AS build-stage

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .

# Compilamos forzando la ruta
RUN npm run build -- --output-path=dist/salida

# --- Etapa 2: Servidor de producción ---
FROM nginx:alpine

# CAMBIO AQUÍ: Añadimos '/browser' al final de la ruta de origen
COPY --from=build-stage /app/dist/salida/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]