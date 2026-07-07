import React from 'react';
import { Text, View } from 'react-native';

export default function SectionTitle({ title, subtitle, action }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: '#241C12' }}>{title}</Text>
        {subtitle ? <Text style={{ marginTop: 4, color: '#6C6050' }}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}