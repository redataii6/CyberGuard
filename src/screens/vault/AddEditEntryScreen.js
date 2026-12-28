import { useState } from 'react';
import { Text } from 'react-native';
import { upsert } from '../../services/vault';
import { Action, Field, Page, s, useVault } from './ui';

export default function AddEditEntryScreen({ navigation, route }) {
  const { entries, save, busy, error } = useVault();
  const id = route.params?.id;
  const item = entries.find(entry => entry.id === id);
  const [form, setForm] = useState(item ?? { title: '', username: '', password: '', notes: '' });
  const [visible, setVisible] = useState(false);
  const [invalid, setInvalid] = useState(false);

  async function submit() {
    if (!form.title.trim() || !form.password || (id && !item)) {
      setInvalid(true);
      return;
    }
    if (await save(upsert(entries, id, form))) navigation.goBack();
  }

  function field(name, label, props) {
    return <Field label={label} value={form[name]} editable={!busy}
      onChangeText={value => setForm({ ...form, [name]: value })} {...props} />;
  }
  return (
    <Page>
      <Text style={s.title}>{id ? 'Edit login' : 'New login'}</Text>
      {field('title', 'Title *')}
      {field('username', 'Username or email')}
      {field('password', 'Password *', { secureTextEntry: !visible, contextMenuHidden: true })}
      <Action secondary label={visible ? 'Hide password' : 'Show password'} onPress={() => setVisible(!visible)} />
      {field('notes', 'Notes', { multiline: true })}
      {invalid && <Text style={s.error}>A title and password are required.</Text>}
      {!!error && <Text style={s.error}>{error}</Text>}
      <Action label={busy ? 'Saving…' : 'Save login'} disabled={busy} onPress={submit} />
      <Action secondary label="Cancel" disabled={busy} onPress={() => navigation.goBack()} />
    </Page>
  );
}
