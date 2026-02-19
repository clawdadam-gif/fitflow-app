#!/bin/bash

# FitFlow Build Script
# Builds APK for Android (works on Linux) and prepares iOS project

set -e

echo "🔨 FitFlow Build Script"
echo "======================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
    echo -e "${GREEN}✓ Dependencies installed${NC}"
else
    echo -e "${GREEN}✓ Dependencies already installed${NC}"
fi

# Check for EAS CLI
if ! command -v eas &> /dev/null; then
    echo -e "${YELLOW}Installing EAS CLI...${NC}"
    npm install -g eas-cli
    echo -e "${GREEN}✓ EAS CLI installed${NC}"
fi

echo ""
echo "Select build target:"
echo "1) Android APK (can build on Linux)"
echo "2) iOS (requires macOS)"
echo "3) Both"
read -p "Enter choice [1-3]: " choice

case $choice in
    1)
        echo ""
        echo -e "${YELLOW}Building Android APK...${NC}"
        eas build --platform android --output ./FitFlow.apk
        echo -e "${GREEN}✓ APK built: ./FitFlow.apk${NC}"
        ;;
    2)
        echo ""
        echo -e "${YELLOW}Building iOS...${NC}"
        eas build --platform ios
        echo -e "${GREEN}✓ iOS build complete${NC}"
        echo -e "${YELLOW}Note: You'll need macOS + Xcode to submit to App Store${NC}"
        ;;
    3)
        echo ""
        echo -e "${YELLOW}Building Android APK...${NC}"
        eas build --platform android --output ./FitFlow.apk
        echo -e "${GREEN}✓ APK built: ./FitFlow.apk${NC}"
        
        echo ""
        echo -e "${YELLOW}Building iOS...${NC}"
        eas build --platform ios
        echo -e "${GREEN}✓ iOS build complete${NC}"
        ;;
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}Build complete! 🎉${NC}"
echo ""
echo "Next steps:"
echo "1. Install API keys (see AI-INTEGRATION.md)"
echo "2. Test on device"
echo "3. Deploy to app stores"
