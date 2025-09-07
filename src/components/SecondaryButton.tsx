import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/Colors';

type Props = { title: string; onPress?: () => void };

export default function SecondaryButton({ title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} activeOpacity={0.9}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCE7F3',     // rosa bem claro como no mockup
    borderWidth: 1,
    borderColor: Colors.border,      // borda delicada
  },
  text: { color: Colors.primary, fontSize: 16, fontWeight: '700' },
});
