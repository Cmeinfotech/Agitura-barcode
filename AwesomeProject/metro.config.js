const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro must ignore Android CMake output (e.g. …/android/.cxx/… from Vision Camera).
 * Those folders are torn down during native builds; on Windows Metro's fallback watcher
 * hits ENOENT on transient CMake paths. blockList is matched against the full path.
 */
const defaultConfig = getDefaultConfig(__dirname);
const baseList = defaultConfig.resolver.blockList;

module.exports = mergeConfig(defaultConfig, {
  resolver: {
    blockList: new RegExp(
      [
        '(?:',
        baseList.source,
        ')',
        '|(?:.*[/\\\\]android[/\\\\]\\.cxx.*)',
        '|(?:.*[/\\\\]build[/\\\\]\\.cxx.*)',
      ].join(''),
      baseList.flags,
    ),
  },
});
