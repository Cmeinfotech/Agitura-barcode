jest.mock('react-native-vision-camera', () => {
  const React = require('react');
  return {
    Camera: () => React.createElement('Camera'),
    useCameraDevice: () => ({ id: 'back', name: 'back' }),
    useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn() }),
    useCodeScanner: () => ({}),
  };
});

jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => {
  const React = require('react');
  return () => React.createElement('Icon');
});
