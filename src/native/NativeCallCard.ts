import {TurboModuleRegistry, type TurboModule} from 'react-native';

export interface Spec extends TurboModule {
  getStatus(): string;
  turnOn(): Promise<string>;
  canSeeContacts(): boolean;
  getMissedCallsStatus(): string;
  setMissedCalls(isOn: boolean): void;
  describeCall(number: string, title: string, body: string): void;
  getSilenceRules(): string;
  setSilenceRules(rules: string): void;
  screenCall(number: string, isUnwanted: boolean): Promise<string>;
  openOverlaySettings(): void;
  openNotificationSettings(): void;
  openDefaultApps(): void;
  showExample(number: string): void;
  hide(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('CallCard');
