import React, {useEffect, useEffectEvent, useRef, useState} from 'react';
import {
  AccessibilityInfo,
  FlatList,
  Keyboard,
  Linking,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import {
  SafeAreaProvider,
  initialWindowMetrics,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {AboutSheet} from './components/AboutSheet';
import {ConfirmSheet} from './components/ConfirmSheet';
import {CountrySheet} from './components/CountrySheet';
import {HistoryRow} from './components/HistoryRow';
import {Notice} from './components/Notice';
import {NumberPanel} from './components/NumberPanel';
import {Result, type Action} from './components/Result';
import {strings} from './i18n';
import {getCountry} from './lib/countries';
import {formatTyped, lookup} from './lib/lookup';
import {nextText} from './lib/typing';
import PhoneTools from './native/NativePhoneTools';
import {fonts, useTheme} from './theme';
import {useHistory} from './useHistory';

const REMEMBER_AFTER = 1500;
const COPIED_MS = 2000;

const numberFromLink = (url: string | null | undefined): string | undefined => {
  const value = url?.match(/^findphonecountry:\/\/lookup\?number=(.*)$/)?.[1];
  return value && decodeURIComponent(value);
};

const Home = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const input = useRef<TextInputInstance>(null);
  const list = useRef<FlatList>(null);
  const {home, entries, chooseHome, remember, forget, forgetAll} = useHistory();
  const [text, setText] = useState('');
  const [sheet, setSheet] = useState<'country' | 'about' | 'clear'>();
  const [notice, setNotice] = useState<{text: string; at: number}>();
  const [copied, setCopied] = useState<string>();
  const result = lookup(text, home);
  const found = result?.status === 'valid' ? result.e164 : undefined;

  const rememberFound = useEffectEvent(remember);

  useEffect(() => {
    if (!found) {
      return undefined;
    }
    const timer = setTimeout(() => rememberFound(found), REMEMBER_AFTER);
    return () => clearTimeout(timer);
  }, [found]);

  const show = (number: string) => {
    Keyboard.dismiss();
    setText(formatTyped(number, home));
    list.current?.scrollToOffset({offset: 0, animated: true});
  };

  useEffect(() => {
    if (!copied) {
      return undefined;
    }
    const timer = setTimeout(() => setCopied(undefined), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const tell = (message: string) => setNotice({text: message, at: Date.now()});

  const openLink = useEffectEvent((url: string | null | undefined) => {
    const number = numberFromLink(url);
    if (number) {
      show(number);
    }
  });

  useEffect(() => {
    Linking.getInitialURL().then(
      url => openLink(url),
      () => undefined,
    );
    const subscription = Linking.addEventListener('url', ({url}) =>
      openLink(url),
    );
    return () => subscription.remove();
  }, []);

  const paste = () => {
    const pasted = PhoneTools.readClipboard();
    if (/\d{3}/.test(pasted.replace(/[^\d]/g, ''))) {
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

  const act = async (action: Action) => {
    if (!result) {
      return;
    }
    if (action === 'copy') {
      PhoneTools.writeClipboard(result.international);
      setCopied(result.e164);
      AccessibilityInfo.announceForAccessibility(strings.copied);
      return;
    }
    const url = {
      call: `tel:${result.e164}`,
      message: `sms:${result.e164}`,
      search: `https://www.google.com/search?q=${encodeURIComponent(
        `"${result.e164}" OR "${result.national}"`,
      )}`,
    }[action];
    try {
      await Linking.openURL(url);
    } catch {
      tell(strings.noApp);
    }
  };

  const clear = () => {
    setText('');
    input.current?.focus();
  };

  return (
    <View style={[styles.page, {backgroundColor: theme.page}]}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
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
                onAction={act}
              />
            )}
            {!result && !entries.length && (
              <Text style={[styles.hint, {color: theme.muted}]}>
                {strings.hint}
              </Text>
            )}
            {entries.length > 0 && (
              <View style={styles.recent}>
                <Text
                  accessibilityRole="header"
                  style={[styles.recentTitle, {color: theme.ink}]}
                >
                  {strings.recent}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={strings.clearRecent}
                  onPress={() => setSheet('clear')}
                  style={({pressed}) => [
                    styles.clear,
                    pressed && {backgroundColor: theme.pressed},
                  ]}
                >
                  <Text style={[styles.clearLabel, {color: theme.muted}]}>
                    {strings.clear}
                  </Text>
                </Pressable>
              </View>
            )}
          </>
        }
      />
      <CountrySheet
        visible={sheet === 'country'}
        selected={home}
        onClose={() => setSheet(undefined)}
        onSelect={id => {
          chooseHome(id);
          setText(current =>
            current.startsWith('+') ? '' : formatTyped(current, id),
          );
          setSheet(undefined);
        }}
      />
      <AboutSheet
        visible={sheet === 'about'}
        onClose={() => setSheet(undefined)}
      />
      <ConfirmSheet
        visible={sheet === 'clear'}
        icon="trash"
        title={strings.clearTitle}
        body={strings.clearBody}
        action={strings.clear}
        onConfirm={forgetAll}
        onClose={() => setSheet(undefined)}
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

const App = () => (
  <SafeAreaProvider initialMetrics={initialWindowMetrics}>
    <Home />
  </SafeAreaProvider>
);

export default App;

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
  recent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingStart: 16,
    paddingEnd: 4,
    paddingTop: 8,
  },
  recentTitle: {
    ...fonts.bold,
    fontSize: 20,
  },
  clear: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  clearLabel: {
    ...fonts.bold,
    fontSize: 16,
  },
});
