#!/bin/bash
# Simple local server for the document sorting app
PORT=3000
echo "🚀 Starting server on http://localhost:$PORT"
echo "Press Ctrl+C to stop the server"
echo ""
cd "$(dirname "$0")"
python3 -m http.server $PORT
