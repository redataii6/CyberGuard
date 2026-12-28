import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function ScanHistoryScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="ScanHistoryScreen"
      description="Scan history is not implemented."
      actions={[
        { label: 'Back to UrlScannerScreen', onPress: () => navigation.navigate('UrlScanner') },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
