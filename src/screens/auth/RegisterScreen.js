import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function RegisterScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="RegisterScreen"
      description="Registration is not implemented. Use the controls to test the authentication stack."
      actions={[
        { label: 'Go to LoginScreen', onPress: () => navigation.navigate('Login') },
        ...(__DEV__ ? [{
          label: 'Continue to app (development only)',
          onPress: () => navigation.getParent()?.navigate('Main'),
        }] : []),
      ]}
    />
  );
}
