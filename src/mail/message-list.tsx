import { useSplitView } from 'adaptive-split-view';
import { PlatformColor, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';

import type { Message } from './messages';

type MessageListProps = {
  messages: Message[];
  selection: string;
  unread: ReadonlySet<string>;
  flagged: ReadonlySet<string>;
  onOpen: (id: string) => void;
};

export function MessageList({ messages, selection, unread, flagged, onOpen }: MessageListProps) {
  // In a narrow window, the message isn't next to the list, so no row is selected.
  const { isCompact } = useSplitView();
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={styles.list}
      contentContainerStyle={styles.rows}
    >
      {messages.length === 0 && <Text style={styles.empty}>No Messages</Text>}
      {messages.map(({ id, sender, subject, time }) => {
        const isSelected = id === selection && !isCompact;
        const isUnread = unread.has(id);
        const isFlagged = flagged.has(id);
        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={[
              isUnread && 'Unread',
              isFlagged && 'Flagged',
              sender,
              subject,
              time,
            ]
              .filter(Boolean)
              .join(', ')}
            onPress={() => onOpen(id)}
            style={[styles.row, isSelected && styles.selectedRow]}
          >
            <View style={[styles.dot, isUnread && styles.unreadDot]} />
            <View style={styles.text}>
              <View style={styles.line}>
                <Text numberOfLines={1} style={styles.sender}>
                  {sender}
                </Text>
                {isFlagged && (
                  <Icon name="flag.fill" size={14} color={PlatformColor('systemOrange')} />
                )}
                <Text style={styles.time}>{time}</Text>
              </View>
              <Text numberOfLines={1} style={styles.subject}>
                {subject}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  rows: { paddingHorizontal: 12, gap: 2 },
  empty: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 17,
    color: PlatformColor('secondaryLabel'),
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderCurve: 'continuous',
  },
  selectedRow: { backgroundColor: PlatformColor('systemFill') },
  dot: { width: 10, height: 10, marginTop: 6, borderRadius: 5 },
  unreadDot: { backgroundColor: PlatformColor('systemBlue') },
  text: { flex: 1, gap: 2 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sender: { flex: 1, fontSize: 17, fontWeight: '600', color: PlatformColor('label') },
  time: { fontSize: 15, color: PlatformColor('secondaryLabel') },
  subject: { fontSize: 15, color: PlatformColor('secondaryLabel') },
});
