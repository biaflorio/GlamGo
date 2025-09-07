import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../theme/Colors';

type Props = { title: string; onPress?: () => void; disabled?: boolean };

export default function PrimaryButton({ title, onPress, disabled }: Props) {
  return (
    <LinearGradient
      // gradiente mais “cremoso”, da esquerda p/ direita
      colors={[Colors.primaryLight, Colors.primary, Colors.primaryDark]}
      locations={[0, 0.6, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.gradient, disabled && { opacity: 0.65 }]}
    >
      <TouchableOpacity style={styles.button} onPress={onPress} disabled={disabled} activeOpacity={0.9}>
        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: 14,
    overflow: 'hidden',
    // sombra suave
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  button: { alignItems: 'center', justifyContent: 'center', height: 52, paddingHorizontal: 12 },
  text: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
