import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type PasswordStrengthScreenProps = RootStackScreenProps<'PasswordStrength'>;

const PasswordStrengthScreen = ({ navigation }: PasswordStrengthScreenProps) => {
  const [password, setPassword] = React.useState('');

  const getPasswordStrength = () => {
    // TODO: Implement password strength calculation
    return 'medium';
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Fortaleza de Contraseña</Text>
        <Text style={styles.subtitle}>
          Crea una contraseña fuerte y segura
        </Text>
      </View>

      {/* TODO: Add password input and strength indicator */}
      <View style={styles.content}>
        <Button
          title="Continuar"
          onPress={() => { }}
        />
      </View>
    </Container>
  );
};

export default PasswordStrengthScreen;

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
