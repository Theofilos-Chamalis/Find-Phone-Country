import React, {type Ref} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  useWindowDimensions,
  View,
  type TextInputInstance,
} from 'react-native';

import {displayName} from '../../app.json';
import {strings} from '../i18n';
import type {Country} from '../lib/countries';
import PhoneTools from '../native/NativePhoneTools';
import {edges, latinFonts, radii, texts, useTheme} from '../theme';
import {Appear} from './Appear';
import {Flag} from './Flag';
import {Icon, type IconName} from './Icon';
import {RoundButton} from './RoundButton';
import {Touchable} from './Touchable';

type Props = {
  ref?: Ref<TextInputInstance>;
  top: number;
  text: string;
  country: Country | undefined;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  onClear: () => void;
  onPaste: () => void;
  onPickContact: () => void;
  onPickCountry: () => void;
  onSettings: () => void;
};

type PanelButtonProps = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

const MAX_FONT_SCALE = 1.2;
const SPACE_AROUND_NUMBER = 176;
const DIGIT_WIDTH = 0.55;

const useNumberSize = (text: string) => {
  const {width, fontScale} = useWindowDimensions();
  const scale = Math.min(fontScale, MAX_FONT_SCALE);
  const fitting =
    (width - SPACE_AROUND_NUMBER) / text.length / DIGIT_WIDTH / scale;
  return Math.floor(Math.max(20, Math.min(32, fitting)));
};

const PanelButton = ({icon, label, onPress}: PanelButtonProps) => {
  const theme = useTheme();
  return (
    <Touchable
      onPress={onPress}
      pressedColor={theme.headerPressed}
      style={[styles.button, {backgroundColor: theme.headerButton}]}
    >
      <Icon name={icon} color={theme.onHeader} size={20} />
      <Text style={[styles.buttonLabel, {color: theme.onHeader}]}>{label}</Text>
    </Touchable>
  );
};

const ThemeButton = () => {
  const theme = useTheme();
  const isDark = useColorScheme() === 'dark';
  return (
    <Appear key={String(isDark)} kind="pop">
      <RoundButton
        icon={isDark ? 'sun' : 'moon'}
        label={isDark ? strings.toLight : strings.toDark}
        onPress={() => PhoneTools.setDarkMode(!isDark)}
        color={theme.onHeader}
        pressedColor={theme.headerPressed}
      />
    </Appear>
  );
};

export const NumberPanel = ({
  ref,
  top,
  text,
  country,
  onChangeText,
  onSubmit,
  onClear,
  onPaste,
  onPickContact,
  onPickCountry,
  onSettings,
}: Props) => {
  const theme = useTheme();
  const fontSize = useNumberSize(text || strings.phoneNumber);
  return (
    <View
      style={[
        styles.panel,
        {backgroundImage: theme.header, paddingTop: top + 8},
      ]}
    >
      <View style={styles.titleRow}>
        <Text
          accessibilityRole="header"
          style={[styles.title, {color: theme.onHeader}]}
        >
          {displayName}
        </Text>
        <ThemeButton />
        <RoundButton
          icon="settings"
          label={strings.settings}
          onPress={onSettings}
          color={theme.onHeader}
          pressedColor={theme.headerPressed}
          style={styles.atEdge}
        />
      </View>

      <View style={[styles.field, {backgroundColor: theme.field}]}>
        <Touchable
          accessibilityLabel={strings.countryButton(
            country?.name ?? strings.notSet,
          )}
          onPress={onPickCountry}
          pressedColor={theme.fieldPressed}
          style={[styles.country, {backgroundColor: theme.fieldSoft}]}
        >
          <Appear key={country?.id} kind="pop">
            <Flag country={country?.id} size={28} />
          </Appear>
          <Icon name="chevron_down" color={theme.fieldMuted} size={16} />
        </Touchable>
        <TextInput
          ref={ref}
          value={text}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          accessibilityLabel={strings.phoneNumber}
          placeholder={strings.phoneNumber}
          placeholderTextColor={theme.fieldMuted}
          keyboardType="phone-pad"
          inputMode="tel"
          autoComplete="off"
          importantForAutofill="no"
          returnKeyType="done"
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          selectionColor={theme.accent}
          cursorColor={theme.accent}
          style={[styles.input, {color: theme.fieldInk, fontSize}]}
        />
        {text !== '' && (
          <Appear kind="pop">
            <RoundButton
              icon="x"
              label={strings.clearNumber}
              onPress={onClear}
              color={theme.fieldMuted}
              pressedColor={theme.fieldPressed}
              size={34}
              iconSize={17}
              style={[styles.clear, {backgroundColor: theme.fieldSoft}]}
            />
          </Appear>
        )}
      </View>

      <View style={styles.buttons}>
        <PanelButton
          icon="clipboard_paste"
          label={strings.paste}
          onPress={onPaste}
        />
        <PanelButton
          icon="contact_round"
          label={strings.contacts}
          onPress={onPickContact}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    paddingHorizontal: edges.box,
    paddingBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingStart: edges.text - edges.box,
  },
  title: {
    flex: 1,
    ...texts.heading,
    ...latinFonts.bold,
  },
  field: {
    direction: 'ltr',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    marginTop: 4,
    paddingHorizontal: 8,
    borderRadius: radii.control + 2,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingStart: 10,
    paddingEnd: 8,
    marginEnd: 10,
    gap: 4,
    borderRadius: radii.control - 4,
  },
  input: {
    flex: 1,
    ...latinFonts.bold,
    height: 60,
    padding: 0,
    paddingBottom: 2,
    includeFontPadding: false,
    textAlignVertical: 'center',
    fontVariant: ['tabular-nums'],
  },
  clear: {
    marginStart: 4,
    marginEnd: 7,
  },
  atEdge: {
    marginEnd: -9,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  button: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: radii.control,
  },
  buttonLabel: {
    ...texts.label,
  },
});
