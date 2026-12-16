import {TurboModuleRegistry, type TurboModule} from 'react-native';

export interface Spec extends TurboModule {
  getLanguage(): string;
  uses24HourClock(): boolean;
  getDeviceCountry(): string;
  pickContactNumber(): Promise<string | null>;
  readClipboard(): string;
  writeClipboard(text: string): void;
  setDarkMode(isOn: boolean): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('PhoneTools');
