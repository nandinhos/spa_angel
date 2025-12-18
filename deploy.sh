#!/bin/bash

# ==============================================================================
# Deploy Script for Angélica Domingos SPA - Hostinger VPS
# ==============================================================================
# 
# USAGE:
#   1. Make this script executable: chmod +x deploy.sh
#   2. Run: ./deploy.sh
#
# PREREQUISITES:
#   - Node.js 18+ installed on VPS
#   - PM2 or similar process manager (optional for serving)
#   - Nginx configured as reverse proxy (recommended)
#
# ==============================================================================

set -e  # Exit on any error

# Configuration - EDIT THESE VALUES
VPS_USER="root"                           # Your VPS SSH user
VPS_HOST="YOUR_VPS_IP"                    # Your Hostinger VPS IP
VPS_PATH="/var/www/spa-angel"             # Deployment path on VPS
REPO_URL="git@github.com:YOUR_USER/spa_angel.git"  # Your Git repo URL

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Starting deployment to Hostinger VPS...${NC}"

# Step 1: Build locally
echo -e "${GREEN}📦 Building production bundle...${NC}"
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ Build failed! 'dist' folder not found.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build successful!${NC}"

# Step 2: Deploy to VPS
echo -e "${GREEN}📤 Uploading to VPS...${NC}"

# Option A: Using rsync (recommended)
rsync -avz --delete dist/ ${VPS_USER}@${VPS_HOST}:${VPS_PATH}/

# Option B: Using scp (alternative)
# scp -r dist/* ${VPS_USER}@${VPS_HOST}:${VPS_PATH}/

echo -e "${GREEN}✅ Files uploaded!${NC}"

# Step 3: Set permissions on VPS
echo -e "${GREEN}🔒 Setting permissions...${NC}"
ssh ${VPS_USER}@${VPS_HOST} "chmod -R 755 ${VPS_PATH}"

echo -e "${GREEN}🎉 Deployment complete!${NC}"
echo -e "${YELLOW}Your site should be live at your domain.${NC}"
