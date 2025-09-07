import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme/Colors';
import { Image } from 'react-native';
import Input from '../components/Input';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import SocialIconButton from '../components/SocialIconButton';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';



export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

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
      <View style={styles.logoHeader}>
        <View style={styles.logoBox}>
          <Image
            source={require('../../assets/logo_glamgo.png')}
            style={styles.logo}
            resizeMode="cover"    
          />
        </View>
        <View style={styles.logoBox2}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="cover"    
          />
        </View>
      </View>
      <Text style={styles.title}>
        Bem Vindo a GlamGo
      </Text>
      <Text style={styles.subtitle}>
        Por favor, faça login com uma conta registrada.{"\n"}
        Se você não tiver uma conta, poderá se registrar.
      </Text>

        <View style={styles.form}>
          <Input
            label="Email" required placeholder="Email"
            value={email} onChangeText={setEmail}
            keyboardType="email-address" autoCapitalize="none"
            icon="person-outline"
          />
          <Input
            label="Senha" required placeholder="Senha"
            value={password} onChangeText={setPassword}
            secureTextEntry icon="lock-closed-outline"
          />

          <View style={styles.row}>
            <TouchableOpacity style={styles.checkbox} onPress={() => setRemember(r => !r)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} >
              <View style={[styles.checkboxBox, remember && styles.checkboxBoxChecked]}>
                {remember ? <View style={styles.checkboxDot} /> : null}
              </View>
              <Text style={styles.checkboxLabel}>Lembrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => console.warn('Esqueceu a senha')}>
              <Text style={styles.forgot}>Esqueceu a senha?</Text>
            </TouchableOpacity>
          </View>

          <PrimaryButton title="Entrar" onPress={() => console.warn('Entrar')} />
          <TouchableOpacity onPress={() => navigation.replace('Register')} style={styles.register}>
                      <Text style={styles.registerText}>Cadastrar</Text>
          </TouchableOpacity>
          
        </View>

        <Text style={styles.centerMuted}>Cadastrar com:</Text>
        <View style={styles.socialRow}>
          <SocialIconButton brand="google" />
          <SocialIconButton brand="microsoft" />
          <SocialIconButton brand="apple" />
        </View>
      </View>
    </KeyboardAwareScrollView>
  </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  wrapper: { padding: 24, gap: 16 },

  logoHeader: { alignItems: 'center', marginTop: 4, marginBottom: 8 },
  logoBox: { width: 150, height: 150, overflow: 'hidden'},
  logo: { width: '100%', height: '100%' },

  logoBox2: { width: 200, height: 120, overflow: 'hidden'},

  title: { fontSize: 28, fontWeight: '800', color: Colors.text, marginBottom: 2 },
  subtitle: { fontSize: 14, color: Colors.mutedText, lineHeight: 20 },

  form: { gap: 12, marginTop: 10 },

  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  checkbox: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  checkboxBox: { width: 18, height: 18, borderRadius: 4, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' },
  checkboxBoxChecked: { borderColor: Colors.primary, backgroundColor: '#f8cfe2' },
  checkboxDot: { width: 12, height: 12, borderRadius: 3, backgroundColor: Colors.primary },
  checkboxLabel: { color: Colors.text },

  forgot: { color: Colors.primary, fontWeight: '700' },

  centerMuted: { textAlign: 'center', marginTop: 18, color: Colors.mutedText },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 10 },
  register: { alignSelf: 'center', marginTop: 8 },
  registerText: { color: Colors.primary, fontWeight: '700' },
  scrollContent: { paddingBottom: 24, flexGrow: 1 },
});

