import React from 'react';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context';

import {HomeScreen} from './HomeScreen';

const App = () => (
  <SafeAreaProvider initialMetrics={initialWindowMetrics}>
    <HomeScreen />
  </SafeAreaProvider>
);

export default App;
