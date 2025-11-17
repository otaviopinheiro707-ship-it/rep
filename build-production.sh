#!/bin/bash

# Script para fazer build e rodar em produção

echo "🏗️  Building frontend..."
cd frontend
npm install
npm run build
cd ..

echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "🚀 Building backend..."
npm run build

echo "✅ Build complete!"
echo ""
echo "🎉 Para rodar em produção, execute:"
echo "   cd backend && npm start"
echo ""
echo "Depois acesse: http://localhost:5000"
