import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type BiometricAuthScreenProps = RootStackScreenProps<'BiometricAuth'>;

const BiometricAuthScreen = ({ navigation }: BiometricAuthScreenProps) => {
  const handleBiometricAuth = async () => {
    // TODO: Implement biometric authentication logic
    console.log('Biometric authentication');
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Autenticación Biométrica</Text>
        <Text style={styles.subtitle}>
          Usa tu huella digital o rostro
        </Text>
      </View>

      {/* TODO: Add biometric UI */}
      <View style={styles.content}>
        <Button
          title="Autenticar"
          onPress={handleBiometricAuth}
        />
      </View>
    </Container>
  );
};

export default BiometricAuthScreen;

const styles = StyleSheet.create({
  header: {
    marginTop: spacing['3xl'],
    marginBottom: spacing['3xl'],
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});
