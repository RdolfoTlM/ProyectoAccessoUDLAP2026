import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type HomeScreenProps = RootStackScreenProps<'Home'>;

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  return (
    <Container safe>
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenido</Text>
        <Text style={styles.subtitle}>Home Screen</Text>
      </View>

      {/* TODO: Add home screen content */}
      <View style={styles.content}>
        <Button
          title="Perfil"
          onPress={() => navigation.navigate('Profile')}
        />
        <Button
          title="Configuración"
          onPress={() => navigation.navigate('Settings')}
        />
      </View>
    </Container>
  );
};

export default HomeScreen;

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
  },
});
