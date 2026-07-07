import React from 'react';
import { View } from 'react-native';

export default function ProgressBar({ progress, color = '#1F5C4E' }) {
  return (
    <View style={{ height: 10, borderRadius: 999, backgroundColor: '#ECE2D5', overflow: 'hidden' }}>
      <View style={{ width: `${Math.max(0, Math.min(100, progress * 100))}%`, height: '100%', backgroundColor: color }} />
    </View>
  );
}