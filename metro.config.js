const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ignore macOS resource fork files
config.resolver.blockList = [
  /\._.*/, // Files starting with ._
  /\.DS_Store$/, // .DS_Store files
];

module.exports = config;
