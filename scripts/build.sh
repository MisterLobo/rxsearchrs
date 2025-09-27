#!/bin/sh

bun run build

cd lib/content
bunx vite build

cd ../worker
bunx vite build

cd ../../
cp ./manifest.json ./dist

cp -r ./rxwasm/pkg ./dist/lib