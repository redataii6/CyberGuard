import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddEditEntryScreen from '../screens/vault/AddEditEntryScreen';
import EntryDetailsScreen from '../screens/vault/EntryDetailsScreen';
import VaultListScreen from '../screens/vault/VaultListScreen';

const Stack = createNativeStackNavigator();

export default function VaultStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="VaultList" component={VaultListScreen} options={{ title: 'Vault' }} />
      <Stack.Screen name="EntryDetails" component={EntryDetailsScreen} options={{ title: 'Entry details' }} />
      <Stack.Screen name="AddEditEntry" component={AddEditEntryScreen} options={{ title: 'Add or edit entry' }} />
    </Stack.Navigator>
  );
}
