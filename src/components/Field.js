import React from 'react';
import { Text, TextInput, View } from 'react-native';

export default function Field({ label, style, inputStyle, ...props }) {
  return (
    <View style={style}>
      {label ? <Text style={{ marginBottom: 8, color: '#51463A', fontWeight: '600' }}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#938671"
        style={[
          {
            backgroundColor: '#FFFDF9',
            borderWidth: 1,
            borderColor: '#DCCDB9',
            borderRadius: 16,
            paddingHorizontal: 14,
            paddingVertical: 12,
            color: '#241C12',
          },
          inputStyle,
        ]}
        {...props}
      />
    </View>
  );
}