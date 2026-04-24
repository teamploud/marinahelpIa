#!/bin/bash

echo "🚀 Setting up Document Sorting App for GitHub Pages..."
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Error: Not a git repository. Run 'git init' first."
    exit 1
fi

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Error: GitHub username is required."
    exit 1
fi

REPO_NAME="document-sorting-app"
REPO_URL="https://github.com/$GITHUB_USER/$REPO_NAME.git"

echo "📝 Repository URL: $REPO_URL"
echo ""

# Add remote origin
echo "🔗 Adding GitHub remote..."
git remote add origin $REPO_URL 2>/dev/null || git remote set-url origin $REPO_URL

# Push to GitHub
echo "⬆️ Pushing to GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ Setup complete!"
echo ""
echo "🌐 Your app will be available at:"
echo "   https://$GITHUB_USER.github.io/$REPO_NAME/"
echo ""
echo "🔍 To make it findable on Google:"
echo "   1. Wait 24-48 hours for GitHub Pages to deploy"
echo "   2. Search for 'tri documents ménagers IA' on Google"
echo "   3. The SEO meta tags are already optimized!"
echo ""
echo "📊 Check deployment status:"
echo "   https://github.com/$GITHUB_USER/$REPO_NAME/actions"