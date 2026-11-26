#!/bin/bash
set -e
cd "$(dirname "$0")"

sudo ionic build --release --aot false --environment prod --output-hashing all --sourcemaps false --extract-css true --named-chunks false --build-optimizer true --minifyjs=true --minifycss=true --optimizejs=true
