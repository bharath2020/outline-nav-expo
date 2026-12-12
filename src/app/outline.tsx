import { useLocalSearchParams } from 'expo-router';

import type { SpaceId } from '@/data/spaces';
import { OutlineScreen } from '@/outline/outline-screen';

export default function OutlineRoute() {
  const { space, item } = useLocalSearchParams<{ space: SpaceId; item: string }>();
  return <OutlineScreen spaceId={space} initialItemId={item} />;
}
