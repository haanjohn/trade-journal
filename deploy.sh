#!/bin/bash
# Deployment Script for Trade Journal

echo "🚀 Starting Deployment..."

# Build and start containers
docker compose up -d --build

echo "⏳ Waiting for container to initialize..."
sleep 5

# Check if container is running
docker compose ps

echo "✅ Deployment Complete!"
