// src/theme/Colors.ts
export const Colors = {
  // fundo levemente rosado do mockup
  background: '#f0f1f1',
  surface: '#FFFFFF',

  // texto e texto suave
  text: '#383a3c',
  mutedText: '#a0a4a8',

  // rosa (botão principal com gradiente)
  primaryLight: '#EC50AB', // topo do gradiente
  primary:      '#EC50AB', // meio
  primaryDark:  '#EC50AB', // base/contraste

  // borda e sombra delicadas
  border: '#a0a4a8',
  shadow: 'rgba(0,0,0,0.06)',
};
export type Theme = typeof Colors;
