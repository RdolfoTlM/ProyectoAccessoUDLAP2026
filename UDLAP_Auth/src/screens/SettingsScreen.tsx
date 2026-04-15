import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type SettingsScreenProps = RootStackScreenProps<'Settings'>;

const SettingsScreen = ({ navigation }: SettingsScreenProps) => {
  return (
    <Container safe>
      <View style={styles.header}>
        <Text style={styles.title}>Configuración</Text>
        <Text style={styles.subtitle}>Ajustes de la aplicación</Text>
      </View>

      {/* TODO: Add settings options */}
      <View style={styles.content}>
        <Text style={styles.text}>Settings Screen</Text>
      </View>
    </Container>
  );
};

export default SettingsScreen;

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
