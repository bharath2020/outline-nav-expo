import { NavigationDestination, NavigationStack } from '@expo/ui/swift-ui';
import { useState, type ReactElement } from 'react';

type DetailStackProps = {
  /** The ids of the screens, from the root to the top one. The same id can be there twice. */
  stack: string[];
  /** Called with the remaining ids when the user goes back. */
  onStackChange: (stack: string[]) => void;
  /** Renders the `DetailScreen` for an id. */
  renderScreen: (id: string) => ReactElement;
};

/** A native navigation stack for the detail column of an `AdaptiveSplitView`. */
export function DetailStack({ stack, onStackChange, renderScreen }: DetailStackProps) {
  const [root, ...pushed] = stack;
  // The depth makes each value unique.
  const path = pushed.map((id, index) => `${index} ${id}`);

  // A popped screen stays mounted until the next push, or it would be blank while it slides away.
  const [mounted, setMounted] = useState(pushed);
  if (pushed.some((id, index) => id !== mounted[index])) setMounted(pushed);

  return (
    <NavigationStack
      path={path}
      // The user can only go back. Pushes come from `stack`.
      onPathChange={(newPath) => onStackChange(stack.slice(0, newPath.length + 1))}
    >
      {renderScreen(root)}
      {mounted.map((id, index) => (
        <NavigationDestination key={`${index} ${id}`} value={`${index} ${id}`}>
          {renderScreen(id)}
        </NavigationDestination>
      ))}
    </NavigationStack>
  );
}
