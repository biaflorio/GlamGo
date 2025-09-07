import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../theme/Colors';
import { FontAwesome } from '@expo/vector-icons';

type Props = { brand: 'google' | 'microsoft' | 'apple'; onPress?: () => void };

const icon: Record<Props['brand'], any> = { google: 'google', microsoft: 'windows', apple: 'apple' };

export default function SocialIconButton({ brand, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.box} onPress={onPress} activeOpacity={0.9}>
      <FontAwesome name={icon[brand]} size={20} color={Colors.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 52, height: 52, borderRadius: 12,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
});
