FROM node:20-alpine

WORKDIR /app

# Copiamos archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código del backend
COPY . .

# Exponemos el puerto en el que corre tu API (comúnmente el 3000)
EXPOSE 3000

# Comando para arrancar el backend en modo desarrollo
CMD ["npm", "run", "start:dev"]