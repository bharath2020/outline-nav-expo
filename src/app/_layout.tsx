import { Stack } from 'expo-router';

/** The stack is outside the tabs, so a pushed screen covers the tab bar or sidebar too. */
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
