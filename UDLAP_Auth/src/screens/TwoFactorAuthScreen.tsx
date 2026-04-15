import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type TwoFactorAuthScreenProps = RootStackScreenProps<'TwoFactorAuth'>;

const TwoFactorAuthScreen = ({ navigation }: TwoFactorAuthScreenProps) => {
  const [code, setCode] = React.useState('');

  const handleVerify2FA = async () => {
    // TODO: Implement 2FA verification logic
    console.log('Verify 2FA:', { code });
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Autenticación de Dos Factores</Text>
        <Text style={styles.subtitle}>
          Ingresa el código de 6 dígitos
        </Text>
      </View>

      {/* TODO: Add 2FA code input */}
      <View style={styles.content}>
        <Button
          title="Verificar"
          onPress={handleVerify2FA}
        />
      </View>
    </Container>
  );
};

export default TwoFactorAuthScreen;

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
