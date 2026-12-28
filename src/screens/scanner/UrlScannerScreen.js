import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function UrlScannerScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="UrlScannerScreen"
      description="URL scanning is not implemented."
      actions={[
        { label: 'Open ScanHistoryScreen', onPress: () => navigation.navigate('ScanHistory') },
        { label: 'Back to DashboardScreen', onPress: () => navigation.getParent()?.navigate('Dashboard') },
      ]}
    />
  );
}
