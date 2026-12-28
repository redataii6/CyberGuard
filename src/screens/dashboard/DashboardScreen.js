import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function DashboardScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="DashboardScreen"
      description={`Development-only authentication bypass: ${__DEV__ ? 'enabled' : 'disabled'}. Dashboard business logic is not implemented.`}
      actions={[
        { label: 'Open SettingsScreen', onPress: () => navigation.getParent()?.navigate('Settings') },
        ...(__DEV__ ? [
          { label: 'Open LoginScreen (route test)', onPress: () => navigation.getParent()?.navigate('Auth') },
        ] : []),
        { label: 'Open Vault tab', onPress: () => navigation.navigate('Vault') },
        { label: 'Open Tools tab', onPress: () => navigation.navigate('Tools') },
        { label: 'Open Scanner tab', onPress: () => navigation.navigate('Scanner') },
        { label: 'Open Learn tab', onPress: () => navigation.navigate('Learn') },
      ]}
    />
  );
}
