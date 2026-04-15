# Quick Reference Guide - UDLAP Auth Project

## 🚀 Comandos Principales

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm start

# Ejecutar en iOS
npm run ios

# Ejecutar en Android
npm run android

# Ejecutar en Web
npm run web

# Compilar para producción
npm run build:ios
npm run build:android
```

## 📁 Archivos Clave

| Archivo | Propósito |
|---------|-----------|
| `app/index.tsx` | Entry point de la app |
| `src/screens/` | Las 12 pantallas |
| `src/components/` | Componentes reutilizables |
| `src/styles/` | Tema, colores, tipografía |
| `src/navigation/` | Navegación |
| `src/utils/` | Validación, API, Storage |
| `src/context/` | Context API |
| `src/types/` | Tipos TypeScript |

## 🎨 Componentes Disponibles

### Container
```tsx
<Container scrollable safe>
  {/* Contenido */}
</Container>
```

### Button
```tsx
<Button
  title="Click"
  onPress={() => {}}
  variant="primary|secondary|outline|danger"
  size="small|medium|large"
  loading={false}
  disabled={false}
/>
```

### Input
```tsx
<Input
  label="Email"
  placeholder="ejemplo@correo.com"
  value={email}
  onChangeText={setEmail}
  keyboardType="email-address|numeric|default|phone-pad"
  error={error}
  secureTextEntry={false}
/>
```

### Loading
```tsx
<Loading size="small|large" color={Colors.primary} />
```

## 🎨 Sistema de Temas

### Colores
```tsx
import { Colors } from '@styles/theme';

Colors.primary       // #007AFF
Colors.secondary     // #5AC8FA
Colors.success       // #34C759
Colors.warning       // #FF9500
Colors.danger        // #FF3B30
Colors.background    // #FFFFFF
Colors.card          // #F9F9F9
Colors.text          // #000000
Colors.textSecondary // #666666
Colors.border        // #E5E5EA
```

### Espaciado
```tsx
import { spacing } from '@styles/theme';

spacing.xs      // 2
spacing.sm      // 4
spacing.md      // 8
spacing.lg      // 12
spacing.xl      // 16
spacing['2xl']  // 20
spacing['3xl']  // 24
```

## 🔧 Validaciones

```tsx
import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validateName,
  getPasswordStrength
} from '@utils/index';

// Uso
if (!validateEmail(email)) {
  setError('Email inválido');
}

const strength = getPasswordStrength(password);
// Retorna: 'weak' | 'medium' | 'strong'
```

## 💾 Almacenamiento Local

```tsx
import { storageService } from '@utils/index';

// Guardar token
await storageService.saveToken(token);

// Obtener token
const token = await storageService.getToken();

// Guardar usuario
await storageService.saveUser(user);

// Obtener usuario
const user = await storageService.getUser();

// Limpiar todo
await storageService.clearAll();
```

## 🔌 Llamadas a API

```tsx
import { apiService } from '@utils/index';

// Login
const result = await apiService.login(email, password);

// Registro
const result = await apiService.register(name, email, password);

// Recuperar contraseña
await apiService.forgotPassword(email);

// Resetear contraseña
await apiService.resetPassword(email, code, newPassword);

// Verificar email
await apiService.verifyEmail(email, code);

// 2FA
await apiService.verify2FA(code);

// Logout
await apiService.logout();

// Perfil
const profile = await apiService.getProfile();
await apiService.updateProfile(data);
```

## 🧭 Navegación

```tsx
import { useNavigation } from '@react-navigation/native';
import { RootStackScreenProps } from '@types/navigation';

// En pantalla
type MyScreenProps = RootStackScreenProps<'ScreenName'>;

const MyScreen = ({ navigation, route }: MyScreenProps) => {
  // Navegar
  navigation.navigate('OtherScreen');
  
  // Con parámetros
  navigation.navigate('ResetPassword', { email: 'test@test.com' });
  
  // Volver atrás
  navigation.goBack();
};
```

## 👤 Context API (Authentication)

```tsx
import { useContext } from 'react';
import { AuthContext } from '@context/AuthContext';

const MyComponent = () => {
  const auth = useContext(AuthContext);
  
  const handleLogin = async () => {
    await auth?.signIn({ email, password });
  };
  
  const handleLogout = async () => {
    await auth?.signOut();
  };
  
  return (
    <>
      {/* Component content */}
    </>
  );
};
```

## 🏗️ Crear Nueva Pantalla

```bash
# 1. Crea el archivo
# src/screens/NewScreen.tsx

# 2. Copia este template
```

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type NewScreenProps = RootStackScreenProps<'NewScreen'>;

export const NewScreen = ({ navigation }: NewScreenProps) => {
  return (
    <Container scrollable safe>
      <View style={styles.header}>
        <Text style={styles.title}>Título</Text>
      </View>
      
      <View style={styles.content}>
        {/* Contenido */}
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
  },
  content: {
    flex: 1,
  },
});
```

```bash
# 3. Exporta en src/screens/index.ts
# export { NewScreen } from './NewScreen';

# 4. Agrega a RootStackParamList en src/types/navigation.ts
# RootStackParamList = {
#   NewScreen: undefined;
# }

# 5. Agrega en RootNavigator.tsx
# <Stack.Screen
#   name="NewScreen"
#   component={NewScreen}
# />
```

## 🛠️ Crear Nuevo Componente

```tsx
// src/components/MyComponent.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, spacing } from '@styles/theme';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
}

export const MyComponent = ({ title, onPress }: MyComponentProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    backgroundColor: Colors.background,
  },
  text: {
    color: Colors.text,
    fontSize: 16,
  },
});
```

Luego exporta en `src/components/index.ts`:
```tsx
export { MyComponent } from './MyComponent';
```

## 📦 Configuración de Ambiente

Crea `.env` en la raíz:
```env
API_URL=https://tu-api.com
API_TIMEOUT=30000
DEBUG=false
```

## 🐛 Debugging

```tsx
// Logs
console.log('Valor:', value);
console.warn('Advertencia:', message);
console.error('Error:', error);

// React DevTools
// Usa React Native Debugger: https://github.com/jhen0409/react-native-debugger
```

## 📱 Pantallas (12 Total)

1. LoginScreen
2. RegisterScreen
3. ForgotPasswordScreen
4. ResetPasswordScreen
5. EmailVerificationScreen
6. TwoFactorAuthScreen
7. BiometricAuthScreen
8. PasswordStrengthScreen
9. HomeScreen
10. ProfileScreen
11. SettingsScreen
12. TermsConditionsScreen / PrivacyPolicyScreen

## 🌐 Tipos TypeScript

```tsx
import { LoginCredentials, SignUpData, User } from '@types/auth';
import { RootStackParamList } from '@types/navigation';
```

## 🎯 Próximos Pasos

1. Abre cualquier pantalla en `src/screens/`
2. Reemplaza el contenido del `<Container>` con tus diseños
3. Prueba con `npm start`
4. Itera hasta tener todas las pantallas completas

---

Para más detalles, ve a:
- `SETUP_COMPLETE.md` - Guía completa
- `FIGMA_IMPLEMENTATION_GUIDE.md` - Cómo implementar diseños
- `DESIGN_IMPLEMENTATION_MAP.md` - Mapeo de diseños a pantallas
