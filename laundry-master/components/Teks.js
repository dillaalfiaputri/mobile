import React from 'react';
import { Text } from 'react-native';
import { colors } from '../theme/warna';

export default function AppText({ style, children, ...props }) {
  return (
    <Text
      style={[{ fontFamily: 'Inter_400Regular', color: colors.textPrimary }, style]}
      {...props}
    >
      {children}
    </Text>
  );
}
