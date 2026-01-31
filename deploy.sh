#!/bin/bash

# Deployment Script for Spectrum Hosting
# This script helps prepare your Next.js app for deployment

echo "1 Stop Smoke Shop - Deployment Preparation"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js version: $(node --version)${NC}"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"

# Build the application
echo ""
echo "🔨 Building application for production..."
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Build completed successfully${NC}"

# Check if static export is configured
if grep -q "output: 'export'" next.config.js 2>/dev/null; then
    echo ""
    echo "📤 Static export detected - files ready in 'out' folder"
    echo -e "${YELLOW}Upload the contents of the 'out' folder to your web server${NC}"
else
    echo ""
    echo "📤 Node.js build detected - files ready in '.next' folder"
    echo -e "${YELLOW}Upload project files (excluding node_modules) to your server${NC}"
    echo -e "${YELLOW}Then run 'npm install --production' and 'npm start' on the server${NC}"
fi

echo ""
echo -e "${GREEN}✅ Deployment preparation complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Review HOSTING_GUIDE.md for detailed instructions"
echo "2. Upload files to Spectrum hosting"
echo "3. Configure DNS settings"
echo "4. Set up SSL certificate"
