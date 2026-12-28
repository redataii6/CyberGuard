import { Children } from 'react';
import { useSelector } from 'react-redux';

import RootNavigator from '../navigation/RootNavigator';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import DashboardScreen from '../screens/dashboard/DashboardScreen';

jest.mock('react-redux', () => ({ useSelector: jest.fn() }));
jest.mock('@react-navigation/native', () => ({ NavigationContainer: 'Container' }));
jest.mock('@react-navigation/native-stack', () => ({
  createNativeStackNavigator: () => ({ Navigator: 'Stack', Screen: 'Screen' }),
}));
jest.mock('../navigation/MainTabs', () => 'MainTabs');

const originalDev = global.__DEV__;
afterEach(() => {
  global.__DEV__ = originalDev;
  useSelector.mockReset();
});

// Inspect the registered screens without mounting a native navigation host.
test.each([
  [false, false, 'Auth', ['Auth']],
  [false, true, 'Main', ['Main', 'Settings']],
  [true, false, 'Main', ['Auth', 'Main', 'Settings']],
  [true, true, 'Main', ['Auth', 'Main', 'Settings']],
])('route access with dev=%s and authenticated=%s', (dev, isAuthenticated, initial, routes) => {
  global.__DEV__ = dev;
  useSelector.mockImplementation(select => select({ auth: { isAuthenticated } }));
  const stack = RootNavigator().props.children;
  expect(stack.props.initialRouteName).toBe(initial);
  expect(Children.toArray(stack.props.children).map(screen => screen.props.name)).toEqual(routes);
});

test.each([false, true])('route test buttons with dev=%s', dev => {
  global.__DEV__ = dev;
  const navigate = jest.fn();
  const navigation = { getParent: () => ({ navigate }) };
  for (const Screen of [LoginScreen, RegisterScreen]) {
    const actions = Screen({ navigation }).props.actions;
    expect(actions).toHaveLength(dev ? 2 : 1);
    if (dev) actions[1].onPress();
  }
  const login = DashboardScreen({ navigation }).props.actions.find(action => action.label.includes('Login'));
  expect(Boolean(login)).toBe(dev);
  login?.onPress();
  expect(navigate.mock.calls).toEqual(dev ? [['Main'], ['Main'], ['Auth']] : []);
});
