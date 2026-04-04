# Stage 1: Build the Frontend
FROM node:20-slim AS frontend-builder
WORKDIR /app/Frontend
COPY Frontend/package*.json ./
RUN npm install
COPY Frontend/ ./
RUN npm run build

# Stage 2: Build the Backend
FROM python:3.10-slim
WORKDIR /app

# Install backend dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend source code
COPY . .

# Copy built frontend assets from Stage 1
COPY --from=frontend-builder /app/Frontend/dist ./Frontend/dist

# Set production environment
ENV PRODUCTION=true
ENV PYTHONUNBUFFERED=1

# Expose the application port
EXPOSE 8080

# Start the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
