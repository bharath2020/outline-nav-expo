import { AdaptiveSplitView, Pane, type BarItem, type CompactPane } from 'adaptive-split-view';
import { router } from 'expo-router';
import { useState } from 'react';

import { MessageList } from './message-list';
import { MessageText, type TextSize } from './message-text';
import { messages, type Message } from './messages';

const filters = { all: 'All Messages', unread: 'Unread', flagged: 'Flagged' };
type Filter = keyof typeof filters;

const textSizes: Record<TextSize, string> = { small: 'Small', medium: 'Medium', large: 'Large' };

/**
 * A second, unrelated user of the split view: a list of messages, and one message at a time in a
 * right pane without a stack.
 */
export function MailScreen() {
  const [selection, setSelection] = useState(messages[0].id);
  const [unread, setUnread] = useState<ReadonlySet<string>>(new Set(['invoice', 'photos', 'bike']));
  const [flagged, setFlagged] = useState<ReadonlySet<string>>(new Set(['photos']));
  const [filter, setFilter] = useState<Filter>('all');
  const [textSize, setTextSize] = useState<TextSize>('medium');
  const [compactPane, setCompactPane] = useState<CompactPane>('left');

  const isShown = ({ id }: Message) =>
    filter === 'all' ||
    // Opening a message makes it read, but it stays in the list until another one is open.
    (filter === 'unread' ? unread.has(id) || id === selection : flagged.has(id));
  const shown = messages.filter(isShown);
  const message = messages.find(({ id }) => id === selection) ?? messages[0];
  const position = shown.indexOf(message);
  const isFlagged = flagged.has(message.id);

  function open(id: string) {
    setSelection(id);
    setUnread(without(unread, id));
    setCompactPane('right');
  }

  const step = (id: string, label: string, icon: 'chevron.up' | 'chevron.down', to?: Message) => ({
    id,
    label,
    icon,
    disabled: !to,
    onPress: () => to && open(to.id),
  });

  const listItems: BarItem[] = [
    {
      id: 'read',
      label: 'Mark All as Read',
      icon: 'envelope.open',
      disabled: unread.size === 0,
      onPress: () => setUnread(new Set()),
    },
    {
      id: 'filter',
      label: 'Filter',
      icon:
        filter === 'all' ? 'line.3.horizontal.decrease' : 'line.3.horizontal.decrease.circle.fill',
      menu: (Object.keys(filters) as Filter[]).map((value) => ({
        id: value,
        label: filters[value],
        checked: value === filter,
        onPress: () => setFilter(value),
      })),
    },
  ];

  const messageItems: BarItem[] = [
    {
      id: 'flag',
      label: isFlagged ? 'Remove Flag' : 'Flag',
      icon: isFlagged ? 'flag.fill' : 'flag',
      onPress: () =>
        setFlagged(isFlagged ? without(flagged, message.id) : new Set([...flagged, message.id])),
    },
    {
      id: 'more',
      label: 'More',
      icon: 'ellipsis',
      menu: [
        {
          id: 'unread',
          label: 'Mark as Unread',
          icon: 'envelope.badge',
          disabled: unread.has(message.id),
          onPress: () => setUnread(new Set([...unread, message.id])),
        },
        {
          id: 'size',
          title: 'Text Size',
          items: (Object.keys(textSizes) as TextSize[]).map((value) => ({
            id: value,
            label: textSizes[value],
            checked: value === textSize,
            onPress: () => setTextSize(value),
          })),
        },
      ],
    },
  ];

  return (
    <AdaptiveSplitView
      left={
        <Pane title="Inbox" trailing={listItems}>
          <MessageList
            messages={shown}
            selection={selection}
            unread={unread}
            flagged={flagged}
            onOpen={open}
          />
        </Pane>
      }
      right={
        <Pane
          title={message.subject}
          leading={[
            step('previous', 'Previous Message', 'chevron.up', shown[position - 1]),
            step('next', 'Next Message', 'chevron.down', shown[position + 1]),
          ]}
          trailing={messageItems}
        >
          <MessageText message={message} size={textSize} />
        </Pane>
      }
      compactPane={compactPane}
      onCompactPaneChange={setCompactPane}
      layout="balanced"
      onHome={() => router.back()}
    />
  );
}

const without = (ids: ReadonlySet<string>, id: string) =>
  new Set([...ids].filter((other) => other !== id));
