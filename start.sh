#!/bin/bash

cd "$(dirname "$0")"
./pocketbase serve --http 127.0.0.1:8099 > pocketbase.log 2>&1 &
