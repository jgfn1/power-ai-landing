#!/bin/sh

# Start the Next.js application in the background
node server.js &

# Start the Express API server using the simplified CommonJS server with .cjs extension
node server-api.cjs &

# Keep the script running
wait 