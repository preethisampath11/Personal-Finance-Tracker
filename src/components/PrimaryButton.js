import React from 'react';
import { Pressable, Text } from 'react-native';

export default function PrimaryButton({ title, onPress, variant = 'solid', style }) {
  const solid = variant === 'solid';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          borderRadius: 16,
          paddingVertical: 14,
          paddingHorizontal: 16,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: solid ? '#1F5C4E' : 'transparent',
          borderWidth: solid ? 0 : 1,
          borderColor: '#1F5C4E',
          opacity: pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      <Text style={{ color: solid ? '#FFF8EE' : '#1F5C4E', fontWeight: '700' }}>{title}</Text>
    </Pressable>
  );
}