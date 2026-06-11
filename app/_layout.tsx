import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Define a sua tela de remédios e esconde o cabeçalho padrão para ficar mais limpo */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
