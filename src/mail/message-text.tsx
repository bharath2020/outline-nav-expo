import { PlatformColor, ScrollView, StyleSheet, Text } from 'react-native';

import type { Message } from './messages';

export type TextSize = 'small' | 'medium' | 'large';
const fontSizes: Record<TextSize, number> = { small: 15, medium: 17, large: 22 };

export function MessageText({ message, size }: { message: Message; size: TextSize }) {
  const fontSize = fontSizes[size];
  return (
    <ScrollView
      // A new message starts at the top.
      key={message.id}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
    >
      <Text accessibilityRole="header" style={styles.subject}>
        {message.subject}
      </Text>
      <Text style={styles.sender}>
        {message.sender}, {message.time}
      </Text>
      <Text style={[styles.body, { fontSize, lineHeight: fontSize * 1.45 }]}>{message.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: 8, maxWidth: 640, paddingTop: 16, paddingHorizontal: 24, paddingBottom: 24 },
  subject: { fontSize: 28, fontWeight: 'bold', color: PlatformColor('label') },
  sender: { fontSize: 15, color: PlatformColor('secondaryLabel') },
  body: { marginTop: 12, color: PlatformColor('label') },
});
