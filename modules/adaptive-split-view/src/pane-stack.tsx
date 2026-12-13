import { NavigationDestination, NavigationStack } from '@expo/ui/swift-ui';
import { useState, type ReactElement } from 'react';

import { StackedPageContext } from './stacked-page-context';

export type PaneStackProps = {
  /** The ids of the pages, from the root to the top one. The same id can be there twice. */
  stack: string[];
  /** Called with the remaining ids when the user goes back. */
  onStackChange: (stack: string[]) => void;
  /** Renders the `Pane` for an id. */
  renderPage: (id: string) => ReactElement;
};

/** A native navigation stack for the right side of an `AdaptiveSplitView`. */
export function PaneStack({ stack, onStackChange, renderPage }: PaneStackProps) {
  const [root, ...pushed] = stack;

  // A popped page stays mounted until the next push, or it would be blank while it slides away.
  const [mounted, setMounted] = useState(pushed);
  if (pushed.some((id, index) => id !== mounted[index])) setMounted(pushed);

  const pages = [root, ...mounted];
  const [titles, setTitles] = useState<Record<string, string>>({});

  const renderAt = (id: string, depth: number) => (
    <StackedPageContext
      value={{
        earlierTitles: pages.slice(0, depth).map((earlier) => titles[earlier] ?? ''),
        goBackTo: (index) => onStackChange(stack.slice(0, index + 1)),
        setTitle: (title) =>
          setTitles((current) => (current[id] === title ? current : { ...current, [id]: title })),
      }}
    >
      {renderPage(id)}
    </StackedPageContext>
  );

  return (
    <NavigationStack
      path={pushed.map(destinationValue)}
      // The user can only go back. Pushes come from `stack`.
      onPathChange={(newPath) => onStackChange(stack.slice(0, newPath.length + 1))}
    >
      {renderAt(root, 0)}
      {mounted.map((id, index) => {
        const value = destinationValue(id, index);
        return (
          <NavigationDestination key={value} value={value}>
            {renderAt(id, index + 1)}
          </NavigationDestination>
        );
      })}
    </NavigationStack>
  );
}

/** The index makes each value unique. */
const destinationValue = (id: string, index: number) => `${index} ${id}`;
