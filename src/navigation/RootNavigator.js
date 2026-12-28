import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import AuthStack from './AuthStack';
import MainTabs from './MainTabs';
import SettingsScreen from '../screens/settings/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const canAccessApp = __DEV__ || isAuthenticated === true;

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={canAccessApp ? 'Main' : 'Auth'}
        screenOptions={{ headerShown: false }}
      >
        {(__DEV__ || !canAccessApp) && <Stack.Screen name="Auth" component={AuthStack} />}
        {canAccessApp && <Stack.Screen name="Main" component={MainTabs} />}
        {canAccessApp && <Stack.Screen name="Settings" component={SettingsScreen} />}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
