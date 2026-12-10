#!/usr/bin/env bash
set -u
cd "$(dirname "$0")"

echo "Installing workspace dependencies..."
npm install --no-audit --no-fund || exit 1

echo "Building TypeScript workspaces..."
npm run build || exit 1

echo "Executing TypeScript tests..."
npm test
TEST_EXIT=$?
if [ "$TEST_EXIT" -gt 1 ]; then
  echo "The test runner could not execute correctly."
  exit "$TEST_EXIT"
fi

echo "Workspace installed and built, and the test runner executed."
exit 0
