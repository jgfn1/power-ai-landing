#!/bin/bash

# Create a .env file with local configuration if it doesn't exist
if [ ! -f .env ]; then
  echo "Creating .env file with local configuration..."
  cat > .env << EOF
MONGODB_URI=mongodb://localhost:27018/power-ai
NEXT_PUBLIC_API_URL=http://localhost:5000/api
JWT_SECRET=your_local_jwt_secret
EOF
fi

# Check if MongoDB is already running
echo "Checking if MongoDB is already running..."
mongo_running=$(ps aux | grep mongod | grep -v grep | wc -l)
if [ "$mongo_running" -eq 0 ]; then
  echo "Starting MongoDB in the background (data/db directory)..."
  mkdir -p data/db
  mongod --dbpath data/db --port 27018 &
else
  echo "MongoDB is already running."
fi

# Start the development servers in the background
echo "Building the server..."
npm run server:build

# Start the servers
echo "Starting the Express API server..."
NODE_ENV=development npm run server:start &
SERVER_PID=$!

echo "Starting the Next.js development server..."
npm run dev &
NEXT_PID=$!

# Function to handle process termination
cleanup() {
  echo "Shutting down servers..."
  kill $SERVER_PID
  kill $NEXT_PID
  
  # Only kill MongoDB if we started it
  if [ "$mongo_running" -eq 0 ]; then
    echo "Shutting down MongoDB..."
    pkill -f "mongod --dbpath data/db"
  fi
  
  exit 0
}

# Handle Ctrl+C gracefully
trap cleanup SIGINT

echo "All services are running!"
echo "- Next.js: http://localhost:3000"
echo "- API Server: http://localhost:5000"
echo "- MongoDB: mongodb://localhost:27018"
echo "Press Ctrl+C to stop all services."

# Wait for processes to finish
wait 