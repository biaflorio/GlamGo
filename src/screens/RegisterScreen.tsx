import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme/Colors';
import Input from '../components/Input';
import PrimaryButton from '../components/PrimaryButton';
import SocialIconButton from '../components/SocialIconButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid
        extraScrollHeight={24}
        extraHeight={Platform.OS === 'android' ? 100 : 0} 
      >
      <View style={styles.wrapper}>
        <Text style={styles.title}>Cadastro</Text>
        <Text style={styles.subtitle}>Preencha as informações abaixo para se inscrever e certifique-se de que as informações ainda não estejam registradas.</Text>

        <View style={styles.form}>
          <Input label="Nome Completo" required placeholder="Nome" value={name} onChangeText={setName} icon="person-outline" />

          <Input label="Email" required placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" icon="mail-outline" />

          <Input label="Celular" required placeholder="11 998877665" value={phone} onChangeText={setPhone} keyboardType="email-address" icon="call-outline" />

          <Input label="Data de Nascimento" required placeholder="11/03/2000" value={birth} onChangeText={setBirth} keyboardType="email-address" icon="calendar-outline" />

          <Input label="Senha" required placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry icon="lock-closed-outline" />

          <Input label="Confirme a Senha" required placeholder="Senha" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry icon="lock-closed-outline" />

          <View style={{ marginTop: 16 }}>
            <PrimaryButton title="Cadastrar" onPress={() => console.warn('Cadastrar')} />            
          </View>

          <TouchableOpacity onPress={() => navigation.replace('Login')} style={styles.haveAccount}>
            <Text style={styles.haveAccountText}>Já tenho conta</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAwareScrollView>
  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  wrapper: { padding: 24, gap: 16 },
  title: { fontSize: 28, fontWeight: '800', color: Colors.text },
  subtitle: { fontSize: 14, color: Colors.mutedText },
  form: { gap: 12, marginTop: 8 },
  haveAccount: { alignSelf: 'center', marginTop: 8 },
  haveAccountText: { color: Colors.primary, fontWeight: '700' },
  centerMuted: { textAlign: 'center', marginTop: 16, color: Colors.mutedText },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 8 },
  scrollContent: { paddingBottom: 24, flexGrow: 1 },
});
