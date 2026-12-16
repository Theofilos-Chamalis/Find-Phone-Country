import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  getDeviceCountry(): string;
  pickContactNumber(): Promise<string | null>;
  readClipboard(): string;
  writeClipboard(text: string): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('PhoneTools');
