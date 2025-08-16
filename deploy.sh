#!/bin/bash

echo "🚀 Quantro Portfolio Deployment Script"
echo "======================================"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Quantro Portfolio"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

# Check if remote exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "🔗 Please add your GitHub remote:"
    echo "   git remote add origin https://github.com/yourusername/quantro-portfolio.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
else
    echo "✅ Remote origin already configured"
    echo "📤 Pushing to GitHub..."
    git add .
    git commit -m "Update: Performance optimizations and fixes"
    git push
fi

echo ""
echo "🎯 Next Steps:"
echo "1. Go to https://vercel.com"
echo "2. Sign up/Login with GitHub"
echo "3. Click 'New Project'"
echo "4. Import your repository"
echo "5. Deploy!"
echo ""
echo "🌐 Alternative: Netlify"
echo "1. Go to https://netlify.com"
echo "2. Connect GitHub account"
echo "3. Import repository"
echo "4. Set build command: npm run build"
echo "5. Set publish directory: .next"
echo ""
echo "✅ Deployment script completed!" 