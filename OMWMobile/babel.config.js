module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@components': './src/components',
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@services': './src/services',
          '@store': './src/store',
          '@utils': './src/utils',
          '@assets': './src/assets',
          '@types': './src/types',
          '@hooks': './src/hooks',
          '@constants': './src/constants',
          '@contexts': './src/contexts',
          '@theme': './src/theme',
          '@config': './src/config',
        },
      },
    ],
    'react-native-reanimated/plugin', // Must be last
  ],
};
