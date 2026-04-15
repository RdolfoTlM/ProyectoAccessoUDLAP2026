# Guía: Implementación de Diseños de Figma

Este documento te guiará sobre cómo implementar los 12 diseños de Figma en las pantallas de React Native.

## Estructura de las Pantallas

Cada pantalla está ubicada en `src/screens/` y tiene la siguiente estructura:

```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button, Input } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type ScreenNameProps = RootStackScreenProps<'ScreenName'>;

export const ScreenNameScreen = ({ navigation }: ScreenNameProps) => {
  // TODO: Implement screen logic
  
  return (
    <Container scrollable safe>
      {/* Your content here */}
    </Container>
  );
};

const styles = StyleSheet.create({
  // Your styles here
});
```

## Las 12 Pantallas

### 1. LoginScreen (`src/screens/LoginScreen.tsx`)
- **Node ID**: 232-211
- **Propósito**: Pantalla de inicio de sesión
- **Componentes clave**: Inputs de email y contraseña, botón de login

### 2. RegisterScreen (`src/screens/RegisterScreen.tsx`)
- **Node ID**: 232-247
- **Propósito**: Pantalla de registro
- **Componentes clave**: Inputs de nombre, email, contraseña, botón de registro

### 3. ForgotPasswordScreen (`src/screens/ForgotPasswordScreen.tsx`)
- **Node ID**: 232-286
- **Propósito**: Recuperación de contraseña
- **Componentes clave**: Input de email, botón de envío

### 4. ResetPasswordScreen (`src/screens/ResetPasswordScreen.tsx`)
- **Node ID**: 232-334
- **Propósito**: Restablecimiento de contraseña
- **Componentes clave**: Inputs de nueva contraseña, confirmación

### 5. EmailVerificationScreen (`src/screens/EmailVerificationScreen.tsx`)
- **Node ID**: 232-387
- **Propósito**: Verificación de email
- **Componentes clave**: Input de código de verificación

### 6. TwoFactorAuthScreen (`src/screens/TwoFactorAuthScreen.tsx`)
- **Node ID**: 232-438
- **Propósito**: Autenticación de dos factores
- **Componentes clave**: Input de código 2FA

### 7. BiometricAuthScreen (`src/screens/BiometricAuthScreen.tsx`)
- **Node ID**: 220-350
- **Propósito**: Autenticación biométrica
- **Componentes clave**: UI biométrica, botones de acción

### 8. PasswordStrengthScreen (`src/screens/PasswordStrengthScreen.tsx`)
- **Node ID**: 220-1131
- **Propósito**: Indicador de fortaleza de contraseña
- **Componentes clave**: Input, indicador de fuerza, validación

### 9. HomeScreen (`src/screens/HomeScreen.tsx`)
- **Node ID**: 229-1180
- **Propósito**: Pantalla principal de la aplicación
- **Componentes clave**: Navegación, contenido principal

### 10. ProfileScreen (`src/screens/ProfileScreen.tsx`)
- **Node ID**: 229-1224
- **Propósito**: Perfil de usuario
- **Componentes clave**: Información de usuario, opciones de perfil

### 11. SettingsScreen (`src/screens/SettingsScreen.tsx`)
- **Node ID**: 229-1265
- **Propósito**: Configuración de la aplicación
- **Componentes clave**: Opciones de configuración, preferencias

### 12. TermsConditionsScreen / PrivacyPolicyScreen
- **Node ID**: 232-115
- **Propósito**: Términos, condiciones y política de privacidad
- **Componentes clave**: Contenido scrollable, botones de aceptación

## Componentes Reutilizables

Ya están disponibles los siguientes componentes:

### Container
```typescript
<Container scrollable safe>
  {/* Content */}
</Container>
```

### Button
```typescript
<Button
  title="Click me"
  onPress={() => {}}
  variant="primary" // primary, secondary, outline, danger
  size="medium" // small, medium, large
  loading={false}
  disabled={false}
/>
```

### Input
```typescript
<Input
  placeholder="Enter email"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address"
  label="Email"
  error={errors.email}
/>
```

### Loading
```typescript
<Loading size="large" color={Colors.primary} />
```

## Sistema de Temas

### Colores
```typescript
import { Colors } from '@styles/theme';

Colors.primary       // Azul principal (#007AFF)
Colors.secondary     // Azul secundario (#5AC8FA)
Colors.success       // Verde (#34C759)
Colors.danger        // Rojo (#FF3B30)
Colors.background    // Blanco (#FFFFFF)
Colors.text          // Negro (#000000)
```

### Espaciado
```typescript
import { spacing } from '@styles/theme';

spacing.xs   // 2
spacing.sm   // 4
spacing.md   // 8
spacing.lg   // 12
spacing.xl   // 16
spacing['2xl'] // 20
spacing['3xl'] // 24
```

## Pasos para Implementar un Diseño

1. **Abre la pantalla correspondiente** en `src/screens/`

2. **Reemplaza el contenido TODO** con los componentes de Figma

3. **Importa los componentes necesarios**:
```typescript
import { Button, Input, Container } from '@components/index';
import { Colors, spacing } from '@styles/theme';
```

4. **Agrega los estilos específicos** en el `StyleSheet.create()`

5. **Implementa la lógica** de la pantalla (validaciones, llamadas a API, etc.)

6. **Prueba la pantalla** ejecutando `npm start`

## Ejemplo: Personalizar LoginScreen

```typescript
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button, Input } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type LoginScreenProps = RootStackScreenProps<'Login'>;

export const LoginScreen = ({ navigation }: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      // Tu lógica de login aquí
      console.log('Logging in with:', { email, password });
      // Si es exitoso, navega a Home
      // navigation.navigate('Home');
    } catch (error) {
      setErrors({ ...errors, submit: 'Error al iniciar sesión' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenido</Text>
        <Text style={styles.subtitle}>Inicia sesión en tu cuenta</Text>
      </View>

      <View style={styles.form}>
        <Input
          label="Email"
          placeholder="ejemplo@correo.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          error={errors.email}
        />

        <Input
          label="Contraseña"
          placeholder="Tu contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        {errors.submit && (
          <Text style={styles.errorText}>{errors.submit}</Text>
        )}

        <Button
          title="Iniciar Sesión"
          onPress={handleLogin}
          loading={loading}
          style={styles.button}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ¿No tienes cuenta?{' '}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate('Register')}
          >
            Regístrate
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
  form: {
    flex: 1,
    marginBottom: spacing.xl,
  },
  button: {
    marginTop: spacing.xl,
  },
  errorText: {
    color: Colors.danger,
    fontSize: 14,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: spacing.xl,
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
```

## Integrando la Navegación

Las pantallas ya están configuradas en `RootStackParamList`. Para agregar una pantalla a la navegación:

1. Abre `src/navigation/RootNavigator.tsx`
2. Importa la pantalla
3. Agrega un `<Stack.Screen>` para la pantalla

```typescript
import { LoginScreen } from '@screens/LoginScreen';

<Stack.Screen
  name="Login"
  component={LoginScreen}
  options={{ headerShown: false }}
/>
```

## Próximos Pasos

1. Revisa each design en Figma
2. Implementa los componentes específicos para cada pantalla
3. Agrega la lógica de autenticación
4. Configura las llamadas a API
5. Prueba en iOS y Android

## Recursos Útiles

- [React Native Docs](https://reactnative.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Figma](https://figma.com/)
