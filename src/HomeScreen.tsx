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
  ToastAndroid,
  View,
  type TextInputInstance,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AboutSheet} from './components/AboutSheet';
import {AreaCodesSheet} from './components/AreaCodesSheet';
import {Appear} from './components/Appear';
import {CallCardTip} from './components/CallCardTip';
import {CallSettings} from './components/CallSettings';
import {Card} from './components/Card';
import {ChatSheet} from './components/ChatSheet';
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
import {useAppLink} from './hooks/useAppLink';
import {useCallCard} from './hooks/useCallCard';
import {useChatApps} from './hooks/useChatApps';
import {useHistory} from './hooks/useHistory';
import {useHomeCountry} from './hooks/useHomeCountry';
import {strings} from './i18n';
import {openChat, type ChatApp} from './lib/chatApps';
import {getCountry} from './lib/countries';
import {findNumber} from './lib/findNumber';
import {forget, forgetAll, rememberLookup} from './lib/historyStore';
import {ignoreError} from './lib/ignoreError';
import {linkFor, type AppLink, type LinkAction} from './lib/links';
import {lookup, type Lookup} from './lib/lookup';
import {formatTyped} from './lib/number';
import {askForRating} from './lib/rating';
import {nextText} from './lib/typing';
import CallCard from './native/NativeCallCard';
import PhoneTools from './native/NativePhoneTools';
import {fonts, useTheme} from './theme';

const REMEMBER_AFTER = 1500;
const RATING_AFTER = 6000;
const COPIED_MS = 2000;
const OVERLAP = 28;

const remove = (number: string) => {
  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  forget(number);
};

export const HomeScreen = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const input = useRef<TextInputInstance>(null);
  const list = useRef<FlatList>(null);
  const [home, chooseHome] = useHomeCountry();
  const callCard = useCallCard();
  const entries = useHistory();
  const [text, setText] = useState('');
  const [sheet, setSheet] = useState<
    'country' | 'codes' | 'chat' | 'about' | 'clear' | 'callCard'
  >();
  const [codes, setCodes] = useState<{country: string; visible: boolean}>();
  const [notice, setNotice] = useState<{text: string; at: number}>();
  const [copied, setCopied] = useState<string>();
  const result = lookup(text, home);
  const validNumber = result?.status === 'valid' ? result.e164 : undefined;
  const chatApps = useChatApps(result);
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

  const showCodes = (country: string) => setCodes({country, visible: true});

  const hideCodes = () => setCodes(codes && {...codes, visible: false});

  const lookUp = (shared: string) => {
    const number = findNumber(shared, home);
    if (number) {
      show(number);
    } else {
      tell(strings.noNumber);
    }
  };

  const paste = () => PhoneTools.readClipboard().then(lookUp, ignoreError);

  const follow = (link: AppLink) => {
    hideCodes();
    setSheet(link.page === 'codes' ? 'codes' : undefined);
    if (link.page === 'lookup') {
      lookUp(link.text);
    } else if (link.page === 'paste') {
      paste();
    }
  };

  useAppLink(follow);
  useAfter(REMEMBER_AFTER, validNumber, rememberLookup);
  useAfter(
    RATING_AFTER,
    sheet || codes?.visible ? undefined : validNumber,
    () => askForRating(entries?.length ?? 0).catch(ignoreError),
  );
  useAfter(COPIED_MS, copied, () => setCopied(undefined));

  const clear = () => {
    setText('');
    input.current?.focus();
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

  const openCallCard = () =>
    callCard.status === 'blocked'
      ? CallCard.openOverlaySettings()
      : setSheet('callCard');

  const chatIn = (app: ChatApp, found: Lookup) => {
    closeSheet();
    if (!openChat(app, found)) {
      tell(strings.noApp);
    } else if (app.needsPaste) {
      ToastAndroid.show(strings.numberCopied(app.name), ToastAndroid.LONG);
    }
  };

  const chat = (found: Lookup) =>
    chatApps.length === 1 ? chatIn(chatApps[0], found) : setSheet('chat');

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
            <CountryHero result={result} onShowCodes={showCodes} />
            <View style={[styles.cards, hasCard && styles.overHero]}>
              {result && (
                <Result
                  key={`${result.country?.id} ${result.status}`}
                  result={result}
                  home={home}
                  copied={copied === result.e164}
                  onChat={chatApps.length ? () => chat(result) : undefined}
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
                    isBlocked={callCard.status === 'blocked'}
                    onOpen={openCallCard}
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
        title={strings.yourCountry}
        visible={sheet === 'country'}
        selected={home}
        onClose={closeSheet}
        onSelect={changeCountry}
        onShowCodes={showCodes}
      />
      <CountrySheet
        title={strings.countryCodes}
        visible={sheet === 'codes'}
        onClose={closeSheet}
        onSelect={showCodes}
        onShowCodes={showCodes}
      />
      <AreaCodesSheet
        country={codes?.country}
        visible={codes?.visible ?? false}
        onClose={hideCodes}
      />
      <ChatSheet
        visible={sheet === 'chat'}
        apps={chatApps}
        onChoose={app => result && chatIn(app, result)}
        onClose={closeSheet}
      />
      <AboutSheet
        visible={sheet === 'about'}
        callCardStatus={callCard.status}
        onCallCard={() => setSheet('callCard')}
        onClose={closeSheet}
      />
      <CallSettings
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
