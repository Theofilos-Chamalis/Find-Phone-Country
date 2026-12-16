import {AppRegistry} from 'react-native';

import {name as appName} from './app.json';
import App from './src/App';
import CallCard from './src/CallCard';

const FIT_CONTENT = {flexShrink: 0};

AppRegistry.setRootViewStyleProvider(({initialProps}) =>
  initialProps?.fitsContent ? FIT_CONTENT : undefined,
);
AppRegistry.registerComponent(appName, () => App);
AppRegistry.registerComponent('CallCard', () => CallCard);
