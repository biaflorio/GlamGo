import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/Colors';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  label: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  secureTextEntry?: boolean;
  icon?: keyof typeof Ionicons.glyphMap | string;
};

export default function Input({
  label, required, placeholder, value, onChangeText,
  keyboardType='default', autoCapitalize='none', secureTextEntry=false, icon='person-outline',
}: Props) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>
        {label} {required ? <Text style={styles.required}>*</Text> : null}
      </Text>

      <View style={[styles.inputRow, focused && styles.inputRowFocused]}>
        {icon ? (
          <View style={styles.leftCapsule} pointerEvents="none">
            <Ionicons name={icon as any} size={18} color={Colors.text} />
          </View>
        ) : null}

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={Colors.mutedText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          secureTextEntry={isPassword && !show}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />

        {isPassword ? (
          <TouchableOpacity onPress={() => setShow(s => !s)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={Colors.mutedText} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontSize: 14, color: Colors.text, fontWeight: '700' },
  required: { color: Colors.primary },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: 12, paddingHorizontal: 10, height: 52,
  },
  inputRowFocused: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF7FB', // leve realce opcional (pode remover se não quiser)
  },
  leftCapsule: {
    width: 34, height: 34, borderRadius: 10,
    backgroundColor: '#FCE7F3', alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  input: { flex: 1, color: Colors.text, fontSize: 16 },
});
