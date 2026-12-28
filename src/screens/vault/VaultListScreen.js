import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { search } from '../../services/vault';
import { Action, Field, Page, s, useVault } from './ui';

export default function VaultListScreen({ navigation }) {
  const { entries } = useVault();
  const [query, setQuery] = useState('');
  const results = search(entries, query);
  return (
    <Page>
      <Text style={s.title}>Saved logins</Text>
      <Action label="Add login" onPress={() => navigation.navigate('AddEditEntry')} />
      <Field label="Search by title or username" value={query} onChangeText={setQuery} />
      <Text style={s.label}>{results.length} of {entries.length} logins</Text>
      {!results.length && <Text style={s.copy}>{entries.length ? 'No matching logins.' : 'Add a sample login to get started.'}</Text>}
      {results.map(item => (
        <Pressable accessibilityRole="button" key={item.id} style={s.input}
          onPress={() => navigation.navigate('EntryDetails', { id: item.id })}>
          <Text style={s.link}>{item.title}</Text>
          {!!item.username && <Text style={s.copy}>{item.username}</Text>}
        </Pressable>
      ))}
    </Page>
  );
}
