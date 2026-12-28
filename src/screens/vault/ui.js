import { createContext, useContext } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const VaultContext = createContext(null);
export const useVault = () => useContext(VaultContext);

export function Page({ children, locked = false }) {
  return (
    <SafeAreaView style={s.page} edges={locked ? ['top'] : []}>
      <KeyboardAvoidingView style={s.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.body, locked && s.center]}>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Action({ label, onPress, secondary, danger, disabled }) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.button, secondary && s.secondary, danger && s.danger, (pressed || disabled) && s.dim]}>
      <Text style={[s.buttonText, secondary && s.link]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, onChangeText, ...props }) {
  const { touch } = useVault();
  return (
    <>
      <Text style={s.label}>{label}</Text>
      <TextInput accessibilityLabel={label} style={s.input} autoCapitalize="none" autoCorrect={false}
        autoComplete="off" importantForAutofill="no" textContentType="none" spellCheck={false}
        onChangeText={value => { touch(); onChangeText(value); }} {...props} />
    </>
  );
}

export const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F4F7FB' },
  body: { padding: 22, gap: 12, width: '100%', maxWidth: 620, alignSelf: 'center' },
  center: { flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '800', color: '#112B46' },
  label: { color: '#41617A', fontWeight: '700', marginTop: 6 },
  copy: { color: '#334D65', fontSize: 16, lineHeight: 23 },
  input: { color: '#102F46', backgroundColor: 'white', borderColor: '#BDD0DD', borderWidth: 1,
    fontSize: 17, padding: 14, borderRadius: 12 },
  button: { backgroundColor: '#00695F', padding: 15, borderRadius: 12, alignItems: 'center' },
  buttonText: { fontSize: 16, color: 'white', fontWeight: '700' },
  link: { color: '#00695F', fontWeight: '700', fontSize: 16 },
  secondary: { backgroundColor: '#DBEFEC' },
  danger: { backgroundColor: '#A3293B' },
  error: { color: '#A3293B', fontWeight: '600' },
  dim: { opacity: 0.6 },
});
