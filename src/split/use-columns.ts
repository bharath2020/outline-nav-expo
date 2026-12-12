import type { NavigationSplitViewVisibility } from '@expo/ui/swift-ui';
import { useEffect, useState } from 'react';

import type { CompactColumn } from './adaptive-split-view';

/**
 * Which columns the split view shows. Folding the window must not hide the sidebar.
 *
 * As the window folds or unfolds, SwiftUI hides the sidebar and shows it again. @expo/ui compares
 * each of these changes with a prop that JavaScript has not updated yet, so only the first arrives
 * and the sidebar would stay hidden. The size class event always follows it, so a requested change
 * waits a moment and is dropped when the size class changes.
 */
export function useColumns(
  compactColumn: CompactColumn,
  onCompactColumnChange: (column: CompactColumn) => void,
) {
  // Unknown until the first event.
  const [isCompact, setIsCompact] = useState<boolean>();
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

  // A wide window must prefer the detail, or folding it would show the sidebar, or a detail with an
  // empty toolbar. SwiftUI asks for the sidebar each time the detail's stack goes back to its root.
  // That request can't just be ignored: SwiftUI keeps it until this column changes.
  const prefersWrongColumn = isCompact === false && compactColumn === 'sidebar';
  useEffect(() => {
    if (prefersWrongColumn) onCompactColumnChange('detail');
  }, [prefersWrongColumn, onCompactColumnChange]);

  const changeSizeClass = (value: boolean) => {
    // The first event in a wide window is not a change.
    if (value !== (isCompact ?? false)) requestVisibility(undefined);
    setIsCompact(value);
  };

  return {
    isCompact: isCompact ?? false,
    changeSizeClass,
    visibility,
    setVisibility,
    requestVisibility,
  };
}
