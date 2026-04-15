import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type EmailVerificationScreenProps = RootStackScreenProps<'EmailVerification'>;

const EmailVerificationScreen = ({ navigation, route }: EmailVerificationScreenProps) => {
  const { email } = route.params;
  const [code, setCode] = React.useState('');

  const handleVerify = async () => {
    // TODO: Implement email verification logic
    console.log('Verify email:', { email, code });
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Verificación de Email</Text>
        <Text style={styles.subtitle}>
          Hemos enviado un código a {email}
        </Text>
      </View>

      {/* TODO: Add code input field */}
      <View style={styles.content}>
        <Button
          title="Verificar"
          onPress={handleVerify}
        />
      </View>
    </Container>
  );
};

export default EmailVerificationScreen;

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
