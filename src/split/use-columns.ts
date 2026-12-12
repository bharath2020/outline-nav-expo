import type { NavigationSplitViewVisibility } from '@expo/ui/swift-ui';
import { useEffect, useState } from 'react';

/**
 * Which columns the split view shows. Folding the window must not hide the sidebar.
 *
 * As the window folds or unfolds, SwiftUI hides the sidebar and shows it again. @expo/ui compares
 * each of these changes with a prop that JavaScript has not updated yet, so only the first arrives
 * and the sidebar would stay hidden. The size class event always follows it, so a requested change
 * waits a moment and is dropped when the size class changes.
 */
export function useColumns(onCompactColumnChange: (column: 'sidebar' | 'detail') => void) {
  const [isCompact, setIsCompact] = useState(false);
  const [visibility, setVisibility] = useState<NavigationSplitViewVisibility>('all');
  const [requested, requestVisibility] = useState<NavigationSplitViewVisibility>();

  useEffect(() => {
    if (!requested) return;
    const timer = setTimeout(() => {
      setVisibility(requested);
      requestVisibility(undefined);
    }, 100);
    return () => clearTimeout(timer);
  }, [requested]);

  const changeSizeClass = (value: boolean) => {
    // The first event only reports the current size class.
    if (value === isCompact) return;
    requestVisibility(undefined);
    setIsCompact(value);
    // The split view starts at the detail each time it becomes compact. If this still said
    // otherwise, the detail's toolbar would stay empty after a few folds.
    if (!value) onCompactColumnChange('detail');
  };
  return {
    isCompact,
    changeSizeClass,
    visibility,
    setVisibility,
    requestVisibility,
  };
}
