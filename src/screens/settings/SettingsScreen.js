import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function SettingsScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="SettingsScreen"
      description="Settings are a placeholder; no preferences are persisted."
      actions={[
        { label: 'Return to DashboardScreen', onPress: () => navigation.navigate('Main', { screen: 'Dashboard' }) },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
