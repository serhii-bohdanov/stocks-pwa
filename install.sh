#!/bin/bash

echo "Installing Stocks PWA..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

echo "Node.js version:"
node --version

# Check if Angular CLI is installed globally
if ! command -v ng &> /dev/null; then
    echo "Installing Angular CLI globally..."
    npm install -g @angular/cli
fi

echo
echo "Installing project dependencies..."
npm install

echo
echo "Installation complete!"
echo
echo "To start the development server, run:"
echo "  npm start"
echo
echo "To build for production, run:"
echo "  npm run build"
echo

