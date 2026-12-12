import { Children, Fragment, type ReactNode } from 'react';
import { PlatformColor, Pressable, StyleSheet, Text, View } from 'react-native';
import type { SFSymbol } from 'sf-symbols-typescript';

import { Icon } from './icon';

type SectionProps = {
  title?: string;
  /** Shows the title larger and in the primary colour. */
  prominent?: boolean;
  /** Where the lines between rows start: at the text, which follows the icon if there is one. */
  separatorInset?: number;
  children: ReactNode;
};

/** A React Native version of one section of an inset grouped list. */
export function Section({ title, prominent, separatorInset = 20, children }: SectionProps) {
  return (
    <View style={styles.section}>
      {title && (
        <Text
          accessibilityRole="header"
          style={[styles.sectionTitle, prominent && styles.prominentTitle]}
        >
          {title}
        </Text>
      )}
      <View style={styles.card}>
        {Children.toArray(children).map((row, index) => (
          <Fragment key={index}>
            {index > 0 && <View style={[styles.separator, { marginLeft: separatorInset }]} />}
            {row}
          </Fragment>
        ))}
      </View>
    </View>
  );
}

type RowProps = {
  icon?: SFSymbol;
  title: string;
  subtitle?: string;
  /** Shown at the trailing edge. */
  value?: string;
  /** Adds a chevron, because pressing a row always opens something. */
  onPress?: () => void;
};

/** The separator inset for a section whose rows have icons. */
export const ICON_ROW_INSET = 60;

export function Row({ icon, title, subtitle, value, onPress }: RowProps) {
  return (
    <Pressable
      accessibilityRole={onPress && 'button'}
      // Without a label, VoiceOver would read the names of the symbols too.
      accessibilityLabel={[title, subtitle, value].filter(Boolean).join(', ')}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressedRow]}
    >
      {icon && <Icon name={icon} />}
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      {value && <Text style={styles.rowValue}>{value}</Text>}
      {onPress && (
        <Icon
          name="chevron.right"
          size={14}
          weight="semibold"
          color={PlatformColor('tertiaryLabel')}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  section: { gap: 8 },
  sectionTitle: {
    marginLeft: 20,
    fontSize: 17,
    fontWeight: '600',
    color: PlatformColor('secondaryLabel'),
  },
  prominentTitle: { fontSize: 20, color: PlatformColor('label') },
  card: {
    overflow: 'hidden',
    borderRadius: 26,
    borderCurve: 'continuous',
    backgroundColor: PlatformColor('secondarySystemGroupedBackground'),
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginRight: 20,
    backgroundColor: PlatformColor('separator'),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    minHeight: 52,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  pressedRow: { backgroundColor: PlatformColor('systemGray4') },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 17, color: PlatformColor('label') },
  rowSubtitle: { fontSize: 15, color: PlatformColor('secondaryLabel') },
  rowValue: { fontSize: 17, color: PlatformColor('secondaryLabel') },
});
