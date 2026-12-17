import {TurboModuleRegistry, type TurboModule} from 'react-native';

export interface Spec extends TurboModule {
  getLanguage(): string;
  uses24HourClock(): boolean;
  getDeviceCountry(): string;
  pickContactNumber(): Promise<string | null>;
  readClipboard(): Promise<string>;
  writeClipboard(text: string): void;
  setDarkMode(isOn: boolean): void;
  findInstalled(packages: string[]): string[];
  openApp(packageName: string, url: string | null): boolean;
  askForRating(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('PhoneTools');
