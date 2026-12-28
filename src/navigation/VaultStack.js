import { useEffect, useState } from 'react';
import { AppState, Platform, Pressable, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { authenticateAsync } from 'expo-local-authentication';
import { usePreventScreenCapture } from 'expo-screen-capture';
import { openVault } from '../services/vault';
import { createVaultSession } from '../services/vaultSession';
import { Action, Page, s, VaultContext } from '../screens/vault/ui';
import AddEditEntryScreen from '../screens/vault/AddEditEntryScreen';
import EntryDetailsScreen from '../screens/vault/EntryDetailsScreen';
import VaultListScreen from '../screens/vault/VaultListScreen';

const Stack = createNativeStackNavigator();

async function authenticate() {
  const result = await authenticateAsync({
    promptMessage: 'Unlock CyberGuard vault',
    biometricsSecurityLevel: 'strong',
    disableDeviceFallback: false,
  });
  return result.success === true;
}

function Unlocked({ state, lock }) {
  usePreventScreenCapture('vault');
  return (
    <VaultContext.Provider value={state}>
      <View style={{ flex: 1 }} onTouchStart={state.touch} onTouchMove={state.touch}>
        <Stack.Navigator screenOptions={{
          headerRight: () => (
            <Pressable accessibilityRole="button" hitSlop={10} onPress={lock}>
              <Text style={s.link}>Lock</Text>
            </Pressable>
          ),
          gestureEnabled: !state.busy,
        }}>
          <Stack.Screen name="VaultList" component={VaultListScreen} options={{ title: 'Vault' }} />
          <Stack.Screen name="EntryDetails" component={EntryDetailsScreen} options={{ title: 'Login details' }} />
          <Stack.Screen name="AddEditEntry" component={AddEditEntryScreen} options={{ title: 'Login' }} />
        </Stack.Navigator>
      </View>
    </VaultContext.Provider>
  );
}

export default function VaultStack({ navigation }) {
  const [state, publish] = useState({ locked: true });
  const [session] = useState(() => createVaultSession({
    authenticate, open: openVault, publish,
    foreground: () => AppState.currentState === 'active' && navigation.isFocused(),
  }));

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', session.lock);
    const change = AppState.addEventListener('change', status => {
      if (status !== 'active') session.obscure();
    });
    const blur = Platform.OS === 'android' && AppState.addEventListener('blur', session.obscure);
    return () => {
      unsubscribe();
      change.remove();
      if (blur) blur.remove();
      session.lock();
    };
  }, [navigation, session]);

  if (!state.locked) return <Unlocked state={state} lock={session.lock} />;
  return (
    <Page locked>
      <Text style={s.label}>CYBERGUARD  /  LOCAL VAULT</Text>
      <Text style={s.title}>Vault locked</Text>
      <Text style={s.copy}>Use your device lock to open this vault. Anyone who can unlock this device can access it.</Text>
      <Text style={s.copy}>Locks when you leave or after 1 minute of inactivity. Unsaved changes are discarded.</Text>
      <Text style={s.copy}>School demo • Use sample logins only. No backup or recovery.</Text>
      {!!state.error && <Text style={s.error}>{state.error}</Text>}
      <Action label={state.busy ? 'Unlocking…' : 'Unlock vault'} disabled={state.busy} onPress={session.unlock} />
    </Page>
  );
}
