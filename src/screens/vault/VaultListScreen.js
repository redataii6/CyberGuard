import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function VaultListScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="VaultListScreen"
      actions={[
        { label: 'Open EntryDetailsScreen', onPress: () => navigation.navigate('EntryDetails') },
        { label: 'Open AddEditEntryScreen', onPress: () => navigation.navigate('AddEditEntry') },
        { label: 'Back to DashboardScreen', onPress: () => navigation.getParent()?.navigate('Dashboard') },
      ]}
    />
  );
}
