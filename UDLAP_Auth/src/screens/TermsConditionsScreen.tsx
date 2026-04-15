import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type TermsConditionsScreenProps = RootStackScreenProps<'TermsConditions'>;

const TermsConditionsScreen = ({ navigation }: TermsConditionsScreenProps) => {
  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Términos y Condiciones</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>
          {/* TODO: Add full terms and conditions text */}
          Aquí van los términos y condiciones...
        </Text>
      </View>
    </Container>
  );
};

export default TermsConditionsScreen;

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  content: {
    flex: 1,
  },
  text: {
    color: Colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
});
