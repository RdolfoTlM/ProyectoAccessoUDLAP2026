import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type RegisterScreenProps = RootStackScreenProps<'Register'>;

export const RegisterScreen = ({ navigation }: RegisterScreenProps) => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleRegister = async () => {
    // TODO: Implement registration logic
    console.log('Register:', { name, email, password });
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Crear Cuenta</Text>
        <Text style={styles.subtitle}>Únete a nosotros hoy</Text>
      </View>

      {/* TODO: Add form fields and register button */}
      <View style={styles.content}>
        <Button
          title="Crear Cuenta"
          onPress={handleRegister}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ¿Ya tienes cuenta?{' '}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate('Login')}
          >
            Inicia sesión
          </Text>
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
  footerText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  link: {
    color: Colors.primary,
    fontWeight: '600',
  },
});
