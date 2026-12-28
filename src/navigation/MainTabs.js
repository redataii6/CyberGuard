import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import AwarenessStack from './AwarenessStack';
import ScannerStack from './ScannerStack';
import VaultStack from './VaultStack';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import PasswordToolsScreen from '../screens/tools/PasswordToolsScreen';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Vault" component={VaultStack} />
      <Tab.Screen name="Tools" component={PasswordToolsScreen} />
      <Tab.Screen name="Scanner" component={ScannerStack} />
      <Tab.Screen name="Learn" component={AwarenessStack} />
    </Tab.Navigator>
  );
}
