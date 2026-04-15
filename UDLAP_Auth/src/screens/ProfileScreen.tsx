import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type ProfileScreenProps = RootStackScreenProps<'Profile'>;

const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  return (
    <Container safe>
      <View style={styles.header}>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.subtitle}>Información de usuario</Text>
      </View>

      {/* TODO: Add profile content */}
      <View style={styles.content}>
        <Text style={styles.text}>Profile Screen</Text>
      </View>
    </Container>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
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
    alignItems: 'center',
  },
  text: {
    color: Colors.text,
    fontSize: 16,
  },
});
