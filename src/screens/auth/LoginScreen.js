import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function LoginScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="LoginScreen"
      description="Authentication is not implemented. This placeholder exists to exercise the authentication routes."
      actions={[
        { label: 'Go to RegisterScreen', onPress: () => navigation.navigate('Register') },
        ...(__DEV__ ? [{
          label: 'Continue to app (development only)',
          onPress: () => navigation.getParent()?.navigate('Main'),
        }] : []),
      ]}
    />
  );
}
