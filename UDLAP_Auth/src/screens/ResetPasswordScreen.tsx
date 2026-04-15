import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type ResetPasswordScreenProps = RootStackScreenProps<'ResetPassword'>;

const ResetPasswordScreen = ({ navigation, route }: ResetPasswordScreenProps) => {
  const { email } = route.params;
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  const handleResetPassword = async () => {
    // TODO: Implement reset password logic
    console.log('Reset password:', { email, newPassword });
    navigation.navigate('Login');
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Nueva Contraseña</Text>
        <Text style={styles.subtitle}>
          Ingresa tu nueva contraseña para {email}
        </Text>
      </View>

      {/* TODO: Add password fields */}
      <View style={styles.content}>
        <Button
          title="Actualizar"
          onPress={handleResetPassword}
        />
      </View>
    </Container>
  );
};

export default ResetPasswordScreen;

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
