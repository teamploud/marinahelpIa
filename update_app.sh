#!/bin/bash

echo "🔄 Updating Document Sorting App..."
echo ""

# Check if git repository
if [ ! -d ".git" ]; then
    echo "❌ Error: Not a git repository."
    exit 1
fi

# Add all changes
echo "📝 Staging changes..."
git add .

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "ℹ️ No changes to commit."
    exit 0
fi

# Commit with timestamp
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
git commit -m "Update: $TIMESTAMP - Automatic deployment"

# Push to GitHub (triggers automatic deployment)
echo "⬆️ Pushing to GitHub Pages..."
git push origin main

echo ""
echo "✅ Update complete!"
echo "🌐 Changes will be live in 1-2 minutes at:"
echo "   https://[your-username].github.io/document-sorting-app/"
echo ""
echo "📊 Check deployment status:"
echo "   https://github.com/[your-username]/document-sorting-app/actions"