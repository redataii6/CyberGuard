import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function AddEditEntryScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="AddEditEntryScreen"
      description="Entry creation and editing are not implemented."
      actions={[
        { label: 'Open EntryDetailsScreen', onPress: () => navigation.navigate('EntryDetails') },
        { label: 'Back to VaultListScreen', onPress: () => navigation.navigate('VaultList') },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
