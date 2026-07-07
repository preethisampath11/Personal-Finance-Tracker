import React from 'react';
import { View } from 'react-native';

export default function Card({ children, style }) {
  return (
    <View
      style={[
        {
          backgroundColor: '#FFF9F0',
          borderRadius: 24,
          padding: 16,
          borderWidth: 1,
          borderColor: '#E7DDCF',
          shadowColor: '#3D2E1F',
          shadowOpacity: 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 10 },
          elevation: 3,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}