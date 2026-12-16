import React, {useRef, useState} from 'react';
import {
  AccessibilityInfo,
  FlatList,
  Keyboard,
  Linking,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AboutSheet} from './components/AboutSheet';
import {CallCardSheet} from './components/CallCardSheet';
import {CallCardTip} from './components/CallCardTip';
import {ConfirmSheet} from './components/ConfirmSheet';
import {CountrySheet} from './components/CountrySheet';
import {HistoryRow} from './components/HistoryRow';
import {Notice} from './components/Notice';
import {NumberPanel} from './components/NumberPanel';
import {RecentHeader} from './components/RecentHeader';
import {Result} from './components/Result';
import {useAfter} from './hooks/useAfter';
import {useCallCard} from './hooks/useCallCard';
import {useHistory} from './hooks/useHistory';
import {useHomeCountry} from './hooks/useHomeCountry';
import {useSharedNumber} from './hooks/useSharedNumber';
import {strings} from './i18n';
import {getCountry} from './lib/countries';
import {linkFor, type LinkAction} from './lib/links';
import {lookup, type Lookup} from './lib/lookup';
import {formatTyped} from './lib/number';
import {nextText} from './lib/typing';
import PhoneTools from './native/NativePhoneTools';
import {fonts, useTheme} from './theme';

const REMEMBER_AFTER = 1500;
const COPIED_MS = 2000;

export const HomeScreen = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const input = useRef<TextInputInstance>(null);
  const list = useRef<FlatList>(null);
  const [home, chooseHome] = useHomeCountry();
  const callCard = useCallCard();
  const {entries, remember, forget, forgetAll} = useHistory();
  const [text, setText] = useState('');
  const [sheet, setSheet] = useState<
    'country' | 'about' | 'clear' | 'callCard'
  >();
  const [notice, setNotice] = useState<{text: string; at: number}>();
  const [copied, setCopied] = useState<string>();
  const result = lookup(text, home);

  const show = (number: string) => {
    Keyboard.dismiss();
    setText(formatTyped(number, home));
    list.current?.scrollToOffset({offset: 0, animated: true});
  };

  const tell = (message: string) => setNotice({text: message, at: Date.now()});

  const closeSheet = () => setSheet(undefined);

  useSharedNumber(show);
  useAfter(
    REMEMBER_AFTER,
    result?.status === 'valid' ? result.e164 : undefined,
    remember,
  );
  useAfter(COPIED_MS, copied, () => setCopied(undefined));

  const clear = () => {
    setText('');
    input.current?.focus();
  };

  const paste = () => {
    const pasted = PhoneTools.readClipboard();
    if (pasted.replace(/\D/g, '').length >= 3) {
      show(pasted);
    } else {
      tell(strings.nothingToPaste);
    }
  };

  const pickContact = async () => {
    try {
      const number = await PhoneTools.pickContactNumber();
      if (number) {
        show(number);
      }
    } catch {
      tell(strings.contactsFailed);
    }
  };

  const copy = ({e164, international}: Lookup) => {
    PhoneTools.writeClipboard(international);
    setCopied(e164);
    AccessibilityInfo.announceForAccessibility(strings.copied);
  };

  const open = async (action: LinkAction, found: Lookup) => {
    try {
      await Linking.openURL(linkFor(action, found));
    } catch {
      tell(strings.noApp);
    }
  };

  const changeCountry = (id: string) => {
    chooseHome(id);
    setText(text.startsWith('+') ? '' : formatTyped(text, id));
    closeSheet();
  };

  return (
    <View style={[styles.page, {backgroundColor: theme.page}]}>
      <StatusBar barStyle="light-content" />
      <NumberPanel
        ref={input}
        top={insets.top}
        text={text}
        country={result ? result.country : getCountry(home)}
        onChangeText={typed => setText(nextText(text, typed, home))}
        onSubmit={Keyboard.dismiss}
        onClear={clear}
        onPaste={paste}
        onPickContact={pickContact}
        onPickCountry={() => setSheet('country')}
        onAbout={() => setSheet('about')}
      />
      <FlatList
        ref={list}
        data={entries}
        keyExtractor={({number}) => number}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{paddingBottom: insets.bottom + 16}}
        renderItem={({item}) => (
          <HistoryRow entry={item} onOpen={show} onRemove={forget} />
        )}
        ListHeaderComponent={
          <>
            {result && (
              <Result
                result={result}
                copied={copied === result.e164}
                onCopy={() => copy(result)}
                onOpen={action => open(action, result)}
              />
            )}
            {!result && entries?.length === 0 && (
              <Text style={[styles.hint, {color: theme.muted}]}>
                {strings.hint}
              </Text>
            )}
            {!result && callCard.showTip && (
              <CallCardTip
                onOpen={() => setSheet('callCard')}
                onHide={callCard.hideTip}
              />
            )}
            {!!entries?.length && (
              <RecentHeader onClear={() => setSheet('clear')} />
            )}
          </>
        }
      />
      <CountrySheet
        visible={sheet === 'country'}
        selected={home}
        onClose={closeSheet}
        onSelect={changeCountry}
      />
      <AboutSheet
        visible={sheet === 'about'}
        callCardStatus={callCard.status}
        onCallCard={() => setSheet('callCard')}
        onClose={closeSheet}
      />
      <CallCardSheet
        visible={sheet === 'callCard'}
        status={callCard.status}
        onTurnOn={callCard.turnOn}
        onClose={closeSheet}
      />
      <ConfirmSheet
        visible={sheet === 'clear'}
        icon="trash"
        title={strings.clearTitle}
        body={strings.clearBody}
        action={strings.clear}
        onConfirm={forgetAll}
        onClose={closeSheet}
      />
      {notice && (
        <Notice
          key={notice.at}
          text={notice.text}
          bottom={insets.bottom + 16}
          onDone={() => setNotice(undefined)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  hint: {
    padding: 16,
    paddingTop: 20,
    ...fonts.medium,
    fontSize: 19,
    lineHeight: 27,
  },
});
