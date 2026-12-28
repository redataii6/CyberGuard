import { useState } from 'react';
import { Text } from 'react-native';
import { Action, Page, s, useVault } from './ui';

export default function EntryDetailsScreen({ navigation, route }) {
  const { entries, save, busy, error } = useVault();
  const [visible, setVisible] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const id = route.params?.id;
  const item = entries.find(entry => entry.id === id);
  if (!item) return <Page><Text style={s.copy}>Login unavailable.</Text></Page>;

  async function remove() {
    if (await save(entries.filter(entry => entry.id !== id))) navigation.popToTop();
  }

  return (
    <Page>
      <Text style={s.title}>{item.title}</Text>
      <Text style={s.label}>Username or email</Text>
      <Text style={s.input}>{item.username || '—'}</Text>
      <Text style={s.label}>Password</Text>
      <Text style={s.input}>{visible ? item.password : '••••••••'}</Text>
      <Action secondary label={visible ? 'Hide password' : 'Show password'} onPress={() => setVisible(!visible)} />
      <Text style={s.label}>Notes</Text>
      <Text style={s.copy}>{item.notes || '—'}</Text>
      {!!error && <Text style={s.error}>{error}</Text>}
      {confirm ? (
        <>
          <Text style={s.error}>Permanently delete this login?</Text>
          <Action danger label="Confirm deletion" disabled={busy} onPress={remove} />
          <Action secondary label="Keep login" disabled={busy} onPress={() => setConfirm(false)} />
        </>
      ) : (
        <>
          <Action label="Edit login" onPress={() => { setVisible(false); navigation.navigate('AddEditEntry', { id }); }} />
          <Action danger label="Delete login" onPress={() => { setVisible(false); setConfirm(true); }} />
        </>
      )}
    </Page>
  );
}
