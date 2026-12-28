import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ScanHistoryScreen from '../screens/scanner/ScanHistoryScreen';
import UrlScannerScreen from '../screens/scanner/UrlScannerScreen';

const Stack = createNativeStackNavigator();

export default function ScannerStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="UrlScanner" component={UrlScannerScreen} options={{ title: 'URL scanner' }} />
      <Stack.Screen name="ScanHistory" component={ScanHistoryScreen} options={{ title: 'Scan history' }} />
    </Stack.Navigator>
  );
}
