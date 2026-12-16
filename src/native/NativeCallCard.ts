import {TurboModuleRegistry, type TurboModule} from 'react-native';

export interface Spec extends TurboModule {
  getStatus(): string;
  turnOn(): Promise<string>;
  canSeeContacts(): boolean;
  openOverlaySettings(): void;
  openDefaultApps(): void;
  showExample(number: string): void;
  hide(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('CallCard');
