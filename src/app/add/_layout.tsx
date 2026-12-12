import { Stack } from 'expo-router';

/** Add supplement flow: Pick (index) → Schedule ([id]). Screens draw their own headers. */
export default function AddSupplementLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
