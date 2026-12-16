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
import {latinFonts, fonts, useTheme} from '../theme';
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
  onAbout: () => void;
};

type PanelButtonProps = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

const MAX_FONT_SCALE = 1.2;
const SPACE_AROUND_NUMBER = 152;
const DIGIT_WIDTH = 0.5;

const useNumberSize = (text: string) => {
  const {width, fontScale} = useWindowDimensions();
  const scale = Math.min(fontScale, MAX_FONT_SCALE);
  const fitting =
    (width - SPACE_AROUND_NUMBER) /
    Math.max(text.length, 1) /
    DIGIT_WIDTH /
    scale;
  return Math.floor(Math.max(20, Math.min(32, fitting)));
};

const PanelButton = ({icon, label, onPress}: PanelButtonProps) => {
  const theme = useTheme();
  return (
    <Touchable
      onPress={onPress}
      pressedColor={theme.headerPressed}
      style={styles.button}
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
    <RoundButton
      icon={isDark ? 'sun' : 'moon'}
      label={isDark ? strings.toLight : strings.toDark}
      onPress={() => PhoneTools.setDarkMode(!isDark)}
      color={theme.onHeader}
      pressedColor={theme.headerPressed}
    />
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
  onAbout,
}: Props) => {
  const theme = useTheme();
  const fontSize = useNumberSize(text);
  return (
    <View
      style={[
        styles.panel,
        {backgroundColor: theme.header, paddingTop: top + 8},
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
          icon="info"
          label={strings.aboutApp}
          onPress={onAbout}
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
          style={styles.country}
        >
          <Flag country={country?.id} size={28} />
          <Icon name="chevron_down" color={theme.fieldInk} size={16} />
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
          <RoundButton
            icon="x"
            label={strings.clearNumber}
            onPress={onClear}
            color={theme.fieldInk}
            pressedColor={theme.fieldPressed}
          />
        )}
      </View>

      <View style={styles.buttons}>
        <PanelButton
          icon="clipboard_paste"
          label={strings.paste}
          onPress={onPaste}
        />
        <View style={[styles.divider, {backgroundColor: theme.headerRule}]} />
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
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    ...latinFonts.bold,
    fontSize: 21,
  },
  field: {
    direction: 'ltr',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 62,
    marginTop: 4,
    paddingStart: 14,
    paddingEnd: 6,
    borderRadius: 10,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingEnd: 6,
    marginEnd: 6,
    gap: 2,
    borderRadius: 8,
  },
  input: {
    flex: 1,
    ...latinFonts.bold,
    height: 60,
    padding: 0,
    textAlignVertical: 'center',
    fontVariant: ['tabular-nums'],
  },
  atEdge: {
    marginEnd: -12,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  divider: {
    width: 1,
    height: 20,
  },
  button: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 8,
  },
  buttonLabel: {
    ...fonts.bold,
    fontSize: 17,
  },
});
