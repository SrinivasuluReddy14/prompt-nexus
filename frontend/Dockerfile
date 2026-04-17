FROM node:20

WORKDIR /app

# Copy only package files first
COPY package*.json ./

# 🔥 Fix npm optional dependency issue
RUN npm cache clean --force
RUN rm -rf node_modules package-lock.json

# Install properly
RUN npm install --legacy-peer-deps

# Copy rest of code
COPY . .

# Expose Angular port
EXPOSE 4200

# Run Angular
CMD ["npm", "start"]