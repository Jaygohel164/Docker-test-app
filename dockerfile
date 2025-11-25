# Use official Node.js image
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose the port your server uses (example: 5050)
EXPOSE 5050

# Start the server
CMD ["node", "server.js"]