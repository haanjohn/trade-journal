#!/bin/sh
set -e

# If the volume-mounted prisma dir has no dev.db, the seed from build is already there
# The prisma/ dir is volume-mounted, so on first run it will be empty
# We need to ensure the migration files and seed DB exist
if [ ! -f ./prisma/dev.db ]; then
    echo "📦 No database found. Initializing from seed..."
    # The volume mount overwrites /app/prisma, so we need to restore migrations
    # We store a backup during build
    if [ -d ./prisma-seed ]; then
        cp -r ./prisma-seed/* ./prisma/
        echo "✅ Database initialized successfully."
    else
        echo "⚠️  No seed database found. Please run migrations manually."
    fi
fi

echo "🚀 Starting server..."
node server.js
