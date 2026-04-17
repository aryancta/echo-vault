# Use the official Node.js 18 image as the base image
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies
RUN npm install --frozen-lockfile

# Copy the rest of the application code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build the Next.js application
RUN npm run build

# Expose the port that the app runs on
EXPOSE 3000

# Set environment variables
ENV NODE_ENV=production
ENV DATABASE_URL="file:./data/production.db"
ENV NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Create directory for database
RUN mkdir -p ./data

# Initialize database and seed data
RUN npx prisma db push && npm run db:seed

# Start the application
CMD ["npm", "start"]