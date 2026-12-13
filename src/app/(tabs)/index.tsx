import { router } from 'expo-router';

import { ICON_ROW_INSET, Row, Section } from '@/components/grouped-list';
import { ItemList } from '@/components/item-list';

export default function EngineeringTab() {
  return (
    <ItemList spaceId="engineering">
      <Section title="Split View Example" separatorInset={ICON_ROW_INSET}>
        <Row
          icon="envelope"
          title="Mail"
          subtitle="Other content in the same split view"
          onPress={() => router.push('/mail')}
        />
      </Section>
    </ItemList>
  );
}
