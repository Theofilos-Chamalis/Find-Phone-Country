import React, {useRef, useState} from 'react';
import {
  FlatList,
  Keyboard,
  StatusBar,
  StyleSheet,
  View,
  type TextInputInstance,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AreaCodesSheet} from './components/AreaCodesSheet';
import {Appear} from './components/Appear';
import {CallCardTip} from './components/CallCardTip';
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
import {Settings} from './components/Settings';
import {useAfter} from './hooks/useAfter';
import {useAppLink} from './hooks/useAppLink';
import {useCallCard} from './hooks/useCallCard';
import {useChatApps} from './hooks/useChatApps';
import {useHistory} from './hooks/useHistory';
import {useHomeCountry} from './hooks/useHomeCountry';
import {useNumberActions} from './hooks/useNumberActions';
import {useSheets} from './hooks/useSheets';
import {strings} from './i18n';
import type {ChatApp} from './lib/chatApps';
import {getCountry} from './lib/countries';
import {findNumber} from './lib/findNumber';
import {forget, forgetAll, rememberLookup} from './lib/historyStore';
import {ignoreError} from './lib/ignoreError';
import type {AppLink} from './lib/links';
import {lookup, type Lookup} from './lib/lookup';
import {formatTyped} from './lib/number';
import {askForRating} from './lib/rating';
import {nextText} from './lib/typing';
import CallCard from './native/NativeCallCard';
import PhoneTools from './native/NativePhoneTools';
import {edges, radii, useTheme} from './theme';

const REMEMBER_AFTER = 1500;
const RATING_AFTER = 6000;

export const HomeScreen = () => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const input = useRef<TextInputInstance>(null);
  const list = useRef<FlatList>(null);
  const [home, chooseHome] = useHomeCountry();
  const callCard = useCallCard();
  const entries = useHistory();
  const [text, setText] = useState('');
  const sheets = useSheets();
  const [codes, setCodes] = useState<{country: string; visible: boolean}>();
  const [notice, setNotice] = useState<{text: string; at: number}>();
  const result = lookup(text, home);
  const validNumber = result?.status === 'valid' ? result.e164 : undefined;
  const chatApps = useChatApps(result);
  const isWelcoming = !result && entries?.length === 0;
  const showTip = !result && entries !== undefined && callCard.showTip;
  const lastIndex = (entries?.length ?? 0) - 1;

  const show = (number: string) => {
    Keyboard.dismiss();
    setText(formatTyped(number, home));
    list.current?.scrollToOffset({offset: 0, animated: true});
  };

  const tell = (message: string) => setNotice({text: message, at: Date.now()});

  const actions = useNumberActions(tell);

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
    sheets.reset(...(link.page === 'codes' ? ['codes' as const] : []));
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
    sheets.current || codes?.visible ? undefined : validNumber,
    () => askForRating(entries?.length ?? 0).catch(ignoreError),
  );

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

  const openCallCard = () => {
    sheets.open('callCard');
    if (callCard.status === 'blocked') {
      CallCard.openOverlaySettings();
    }
  };

  const chatIn = (app: ChatApp, found: Lookup) => {
    sheets.back();
    actions.chatIn(app, found);
  };

  const chat = (found: Lookup) =>
    chatApps.length === 1
      ? actions.chatIn(chatApps[0], found)
      : sheets.open('chat');

  const changeCountry = (id: string) => {
    chooseHome(id);
    setText(text.startsWith('+') ? '' : formatTyped(text, id));
    sheets.back();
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
        onPickCountry={() => sheets.open('country')}
        onSettings={() => sheets.open('settings')}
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
            onRemove={forget}
          />
        )}
        ListHeaderComponent={
          <>
            <CountryHero
              result={result}
              isWelcoming={isWelcoming}
              onShowCodes={showCodes}
            />
            <View style={[styles.sheet, {backgroundColor: theme.page}]}>
              <View style={styles.cards}>
                {result && (
                  <Result
                    key={`${result.country?.id} ${result.status}`}
                    result={result}
                    home={home}
                    copied={actions.copied === result.e164}
                    onChat={chatApps.length ? () => chat(result) : undefined}
                    onCopy={() => actions.copy(result)}
                    onOpen={action => actions.open(action, result)}
                  />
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
                <RecentHeader onClear={() => sheets.open('clear')} />
              )}
            </View>
          </>
        }
      />
      <KeyboardBacking />
      <CountrySheet
        title={strings.yourCountry}
        visible={sheets.current === 'country'}
        selected={home}
        onClose={sheets.back}
        onSelect={changeCountry}
        onShowCodes={showCodes}
      />
      <CountrySheet
        title={strings.countryCodes}
        visible={sheets.current === 'codes'}
        onClose={sheets.back}
        onSelect={showCodes}
        onShowCodes={showCodes}
      />
      <AreaCodesSheet
        country={codes?.country}
        visible={codes?.visible ?? false}
        onClose={hideCodes}
      />
      <ChatSheet
        visible={sheets.current === 'chat'}
        apps={chatApps}
        onChoose={app => result && chatIn(app, result)}
        onClose={sheets.back}
      />
      <Settings
        sheet={sheets.current}
        callCardStatus={callCard.status}
        onTurnOnCallCard={callCard.turnOn}
        onOpen={sheets.open}
        onBack={sheets.back}
      />
      <ConfirmSheet
        visible={sheets.current === 'clear'}
        title={strings.clearTitle}
        body={strings.clearBody}
        action={strings.clear}
        onConfirm={forgetAll}
        onClose={sheets.back}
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
    paddingHorizontal: edges.box,
  },
  sheet: {
    minHeight: radii.sheet,
    marginTop: -radii.sheet,
    paddingTop: edges.box,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
  },
});
