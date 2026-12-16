import React, {useRef, useState} from 'react';
import {
  AccessibilityInfo,
  FlatList,
  Keyboard,
  LayoutAnimation,
  Linking,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AboutSheet} from './components/AboutSheet';
import {Appear} from './components/Appear';
import {CallCardSheet} from './components/CallCardSheet';
import {CallCardTip} from './components/CallCardTip';
import {Card} from './components/Card';
import {ConfirmSheet} from './components/ConfirmSheet';
import {CountryHero} from './components/CountryHero';
import {CountrySheet} from './components/CountrySheet';
import {HistoryRow} from './components/HistoryRow';
import {KeyboardBacking} from './components/KeyboardBacking';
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
const OVERLAP = 28;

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
  const showHint = !result && entries?.length === 0;
  const showTip = !result && entries !== undefined && callCard.showTip;
  const lastIndex = (entries?.length ?? 0) - 1;
  const hasCard = result !== undefined || showHint || showTip;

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

  const remove = (number: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    forget(number);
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
        renderItem={({item, index}) => (
          <HistoryRow
            entry={item}
            isFirst={index === 0}
            isLast={index === lastIndex}
            onOpen={show}
            onRemove={remove}
          />
        )}
        ListHeaderComponent={
          <>
            <CountryHero result={result} />
            <View style={[styles.cards, hasCard && styles.overHero]}>
              {result && (
                <Result
                  key={`${result.country?.id} ${result.status}`}
                  result={result}
                  home={home}
                  copied={copied === result.e164}
                  onCopy={() => copy(result)}
                  onOpen={action => open(action, result)}
                />
              )}
              {showHint && (
                <Appear>
                  <Card>
                    <Text style={[styles.hint, {color: theme.ink}]}>
                      {strings.hint}
                    </Text>
                  </Card>
                </Appear>
              )}
              {showTip && (
                <Appear delay={45}>
                  <CallCardTip
                    onOpen={() => setSheet('callCard')}
                    onHide={callCard.hideTip}
                  />
                </Appear>
              )}
            </View>
            {!!entries?.length && (
              <RecentHeader onClear={() => setSheet('clear')} />
            )}
          </>
        }
      />
      <KeyboardBacking />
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
  cards: {
    gap: 12,
    paddingHorizontal: 12,
  },
  overHero: {
    marginTop: -OVERLAP,
  },
  hint: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    ...fonts.medium,
    fontSize: 19,
    lineHeight: 27,
  },
});
