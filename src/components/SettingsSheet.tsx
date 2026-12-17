import React, {type ComponentProps} from 'react';
import {Linking, ScrollView, StyleSheet} from 'react-native';

import type {CallCardStatus} from '../hooks/useCallCard';
import type {SheetName} from '../hooks/useSheets';
import {joinDetails, strings} from '../i18n';
import {getCountry} from '../lib/countries';
import {ignoreError} from '../lib/ignoreError';
import {isSilencing, type SilenceRules} from '../lib/silence';
import {edges, useTheme} from '../theme';
import {ContactCalls} from './ContactCalls';
import {Icon, type IconName} from './Icon';
import {MissedCalls} from './MissedCalls';
import {Row, RowGroup, RowIcon} from './Row';
import {RowStatus} from './RowStatus';
import {Sheet} from './Sheet';

type Props = {
  visible: boolean;
  callCardStatus: CallCardStatus;
  rules: SilenceRules;
  onOpen: (sheet: SheetName) => void;
  onClose: () => void;
};

type Link = {
  icon: IconName;
  label: string;
  url: string;
};

const REPOSITORY = 'https://github.com/Theofilos-Chamalis/Find-Phone-Country';

const LINKS: Link[] = [
  {
    icon: 'mail',
    label: strings.writeDeveloper,
    url: 'mailto:theofxam@gmail.com?subject=Find%20Phone%20Country',
  },
  {
    icon: 'lock',
    label: strings.privacyPolicy,
    url: `${REPOSITORY}/blob/master/PRIVACY.md`,
  },
  {
    icon: 'code',
    label: strings.sourceCode,
    url: REPOSITORY,
  },
];

const CALL_CARD_STATES: Record<
  CallCardStatus,
  ComponentProps<typeof RowStatus>
> = {
  unsupported: {label: strings.off, tone: 'off'},
  off: {label: strings.off, tone: 'off'},
  blocked: {label: strings.needsPermission, tone: 'caution'},
  on: {label: strings.on, tone: 'on'},
};

const describeRules = ({fake, sales, countries}: SilenceRules): string =>
  joinDetails(
    fake && strings.silenceFake,
    sales && strings.silenceSales,
    ...countries.map(id => getCountry(id)?.name),
  );

export const SettingsSheet = ({
  visible,
  callCardStatus,
  rules,
  onOpen,
  onClose,
}: Props) => {
  const theme = useTheme();
  return (
    <Sheet title={strings.settings} visible={visible} onClose={onClose}>
      <ScrollView contentContainerStyle={styles.content}>
        {callCardStatus !== 'unsupported' && (
          <RowGroup title={strings.calls}>
            <Row
              leading={<RowIcon name="phone_incoming" />}
              title={strings.callCard}
              onPress={() => onOpen('callCard')}
            >
              <RowStatus {...CALL_CARD_STATES[callCardStatus]} />
            </Row>
            {callCardStatus === 'on' && (
              <>
                <Row
                  leading={<RowIcon name="bell_off" />}
                  title={strings.silenceCalls}
                  body={describeRules(rules) || strings.silenceCallsBody}
                  bodyLines={2}
                  onPress={() => onOpen('silence')}
                >
                  <RowStatus
                    label={isSilencing(rules) ? strings.on : strings.off}
                    tone={isSilencing(rules) ? 'on' : 'off'}
                  />
                </Row>
                <MissedCalls />
                <ContactCalls />
              </>
            )}
          </RowGroup>
        )}
        <RowGroup title={strings.app}>
          <Row
            leading={<RowIcon name="info" />}
            title={strings.aboutApp}
            onPress={() => onOpen('about')}
          >
            <Icon mirrors name="chevron_right" color={theme.line} size={20} />
          </Row>
          {LINKS.map(({icon, label, url}) => (
            <Row
              key={url}
              leading={<RowIcon name={icon} />}
              title={label}
              role="link"
              onPress={() => Linking.openURL(url).catch(ignoreError)}
            >
              <Icon
                mirrors
                name="arrow_up_right"
                color={theme.line}
                size={20}
              />
            </Row>
          ))}
        </RowGroup>
      </ScrollView>
    </Sheet>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: 14,
    paddingHorizontal: edges.box,
  },
});
