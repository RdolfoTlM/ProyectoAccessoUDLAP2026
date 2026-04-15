import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type ForgotPasswordScreenProps = RootStackScreenProps<'ForgotPassword'>;

export const ForgotPasswordScreen = ({ navigation }: ForgotPasswordScreenProps) => {
  const [email, setEmail] = React.useState('');

  const handleSendReset = async () => {
    // TODO: Implement send reset email logic
    console.log('Send reset email:', { email });
    navigation.navigate('ResetPassword', { email });
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Recuperar Contraseña</Text>
        <Text style={styles.subtitle}>
          Ingresa tu email para recibir instrucciones
        </Text>
      </View>

      {/* TODO: Add email input field */}
      <View style={styles.content}>
        <Button
          title="Enviar"
          onPress={handleSendReset}
        />
      </View>

      <View style={styles.footer}>
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Login')}
        >
          Volver al inicio de sesión
        </Text>
      </View>
    </Container>
  );
};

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
  footer: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  link: {
    color: Colors.primary,
    fontWeight: '600',
  },
});
