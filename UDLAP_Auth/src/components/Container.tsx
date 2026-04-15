import React, { ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ViewStyle,
} from 'react-native';
import { Colors, spacing } from '@styles/theme';

interface ContainerProps {
  children: ReactNode;
  style?: ViewStyle;
  scrollable?: boolean;
  safe?: boolean;
}

export const Container = ({
  children,
  style,
  scrollable = false,
  safe = true,
}: ContainerProps) => {
  const Wrapper = safe ? SafeAreaView : View;

  if (scrollable) {
    return (
      <Wrapper style={[styles.container, style]}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </Wrapper>
    );
  }

  return <Wrapper style={[styles.container, style]}>{children}</Wrapper>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: spacing.md,
  },
});
