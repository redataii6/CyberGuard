import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function EntryDetailsScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="EntryDetailsScreen"
      actions={[
        { label: 'Open AddEditEntryScreen', onPress: () => navigation.navigate('AddEditEntry') },
        { label: 'Back to VaultListScreen', onPress: () => navigation.navigate('VaultList') },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
