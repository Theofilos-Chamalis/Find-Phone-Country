import React, { type Ref } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
  type TextInputInstance,
} from 'react-native';

import { flagOf, type Country } from '../lib/countries';
import { fonts, useTheme } from '../theme';
import { Icon, type IconName } from './Icon';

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
const SPACE_AROUND_NUMBER = 124;
const DIGIT_WIDTH = 0.5;

const useNumberSize = (text: string) => {
  const { width, fontScale } = useWindowDimensions();
  const scale = Math.min(fontScale, MAX_FONT_SCALE);
  const fitting =
    (width - SPACE_AROUND_NUMBER) /
    Math.max(text.length, 1) /
    DIGIT_WIDTH /
    scale;
  return Math.floor(Math.max(20, Math.min(32, fitting)));
};

const PanelButton = ({ icon, label, onPress }: PanelButtonProps) => {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderColor: theme.panelInk },
        pressed && { backgroundColor: theme.panelPressed },
      ]}
    >
      <Icon name={icon} color={theme.panelInk} size={20} />
      <Text style={[styles.buttonLabel, { color: theme.panelInk }]}>
        {label}
      </Text>
    </Pressable>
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
        { backgroundColor: theme.panel, paddingTop: top + 8 },
      ]}
    >
      <View style={styles.titleRow}>
        <Text
          accessibilityRole="header"
          style={[styles.title, { color: theme.panelInk }]}
        >
          Find Phone Country
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="About this app"
          onPress={onAbout}
          style={({ pressed }) => [
            styles.round,
            pressed && { backgroundColor: theme.panelPressed },
          ]}
        >
          <Icon name="info" color={theme.panelInk} />
        </Pressable>
      </View>

      <View style={[styles.field, { borderColor: theme.panelInk }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Country: ${country?.name ?? 'not set'}. Change`}
          onPress={onPickCountry}
          style={({ pressed }) => [
            styles.country,
            pressed && { backgroundColor: theme.panelPressed },
          ]}
        >
          <Text style={styles.flag}>{country ? flagOf(country.id) : '🌐'}</Text>
          <Icon name="chevron_down" color={theme.panelInk} size={16} />
        </Pressable>
        <TextInput
          ref={ref}
          value={text}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          accessibilityLabel="Phone number"
          placeholder="Phone number"
          placeholderTextColor={theme.panelMuted}
          keyboardType="phone-pad"
          inputMode="tel"
          autoComplete="off"
          importantForAutofill="no"
          returnKeyType="done"
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          selectionColor={theme.area}
          cursorColor={theme.area}
          style={[styles.input, { color: theme.panelInk, fontSize }]}
        />
        {text !== '' && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear number"
            onPress={onClear}
            style={({ pressed }) => [
              styles.round,
              pressed && { backgroundColor: theme.panelPressed },
            ]}
          >
            <Icon name="x" color={theme.panelInk} />
          </Pressable>
        )}
      </View>

      <View style={styles.buttons}>
        <PanelButton icon="clipboard_paste" label="Paste" onPress={onPaste} />
        <PanelButton
          icon="contact_round"
          label="Contacts"
          onPress={onPickContact}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 19,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    borderBottomWidth: 3,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingRight: 6,
    marginRight: 6,
    gap: 2,
    borderRadius: 8,
  },
  flag: {
    fontSize: 28,
    color: '#000',
  },
  input: {
    flex: 1,
    fontFamily: fonts.bold,
    paddingHorizontal: 0,
    paddingVertical: 8,
    fontVariant: ['tabular-nums'],
  },
  round: {
    width: 48,
    height: 48,
    marginRight: -12,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  button: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 8,
  },
  buttonLabel: {
    fontFamily: fonts.bold,
    fontSize: 17,
  },
});
