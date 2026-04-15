# Mapeo de Diseños Figma a Pantallas React Native

Este documento identifica qué pantalla corresponde a cada diseño en Figma y qué elementos necesitas implementar.

## 🎯 Los 12 Diseños y Sus Pantallas

### Diseño 1: Login
- **URL**: `node-id=232-211`
- **Pantalla**: `src/screens/LoginScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Logo/Header
  - [ ] Input de Email
  - [ ] Input de Contraseña
  - [ ] Botón "Iniciar Sesión"
  - [ ] Link "Olvidé mi contraseña"
  - [ ] Link "Crear cuenta"
  - [ ] Posible integración con redes sociales

### Diseño 2: Registro
- **URL**: `node-id=232-247`
- **Pantalla**: `src/screens/RegisterScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Logo/Header
  - [ ] Input de Nombre
  - [ ] Input de Email
  - [ ] Input de Contraseña
  - [ ] Input de Confirmar Contraseña
  - [ ] Checkbox de Términos y Condiciones
  - [ ] Botón "Crear Cuenta"
  - [ ] Link "Ya tengo cuenta"

### Diseño 3: Recuperación de Contraseña
- **URL**: `node-id=232-286`
- **Pantalla**: `src/screens/ForgotPasswordScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Título "Recuperar Contraseña"
  - [ ] Input de Email
  - [ ] Botón "Enviar Instrucciones"
  - [ ] Mensaje de información
  - [ ] Link "Volver al Login"

### Diseño 4: Restablecimiento de Contraseña
- **URL**: `node-id=232-334`
- **Pantalla**: `src/screens/ResetPasswordScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Título "Nueva Contraseña"
  - [ ] Input de Nueva Contraseña
  - [ ] Input de Confirmación
  - [ ] Indicador de Fortaleza
  - [ ] Botón "Actualizar"

### Diseño 5: Verificación de Email
- **URL**: `node-id=232-387`
- **Pantalla**: `src/screens/EmailVerificationScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Título "Verifica tu Email"
  - [ ] Descripción del email enviado
  - [ ] Inputs para código de 6 dígitos
  - [ ] Botón "Verificar"
  - [ ] Link "Reenviare código"

### Diseño 6: Autenticación de Dos Factores
- **URL**: `node-id=232-438`
- **Pantalla**: `src/screens/TwoFactorAuthScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Título "Verificación de Seguridad"
  - [ ] Descripción de 2FA
  - [ ] Inputs para código de 6 dígitos
  - [ ] Botón "Verificar"
  - [ ] Opción "Usar código de respaldo"

### Diseño 7: Autenticación Biométrica
- **URL**: `node-id=220-350`
- **Pantalla**: `src/screens/BiometricAuthScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Icono de huella digital/rostro
  - [ ] Título descriptivo
  - [ ] Botón "Desbloquear con Biometría"
  - [ ] Botón "Usar Contraseña"
  - [ ] Animación de escaneo

### Diseño 8: Indicador de Fortaleza de Contraseña
- **URL**: `node-id=220-1131`
- **Pantalla**: `src/screens/PasswordStrengthScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Input de Contraseña
  - [ ] Barra de fortaleza (Débil/Media/Fuerte)
  - [ ] Requisitos de contraseña (validitas en vivo)
  - [ ] Botón "Continuar"

### Diseño 9: Pantalla Principal/Home
- **URL**: `node-id=229-1180`
- **Pantalla**: `src/screens/HomeScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Header con saludo
  - [ ] Card de estado del usuario
  - [ ] Menú de opciones principales
  - [ ] Acceso a Perfil, Configuración, etc.

### Diseño 10: Perfil de Usuario
- **URL**: `node-id=229-1224`
- **Pantalla**: `src/screens/ProfileScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Avatar del usuario
  - [ ] Información personal
  - [ ] Email
  - [ ] Teléfono
  - [ ] Botón "Editar Perfil"
  - [ ] Botón "Cambiar Contraseña"

### Diseño 11: Configuración
- **URL**: `node-id=229-1265`
- **Pantalla**: `src/screens/SettingsScreen.tsx`
- **Elementos a Implementar**:
  - [ ] Opciones de privacidad
  - [ ] Configuración de notificaciones
  - [ ] Preferencias de idioma
  - [ ] Gestión de sesiones
  - [ ] Botón "Cerrar Sesión"
  - [ ] Información de seguridad

### Diseño 12: Términos y Política de Privacidad
- **URL**: `node-id=232-115`
- **Pantalla**: 
  - `src/screens/TermsConditionsScreen.tsx` (Términos)
  - `src/screens/PrivacyPolicyScreen.tsx` (Privacidad)
- **Elementos a Implementar**:
  - [ ] Título descriptivo
  - [ ] Contenido scrollable
  - [ ] Botón "Aceptar" (si es necesario)
  - [ ] Link "Volver"

## 🔄 Proceso de Implementación

Para cada diseño, sigue estos pasos:

### Paso 1: Analizar el Diseño en Figma
1. Abre el URL del diseño en Figma
2. Identifica todos los componentes visuales
3. Anota los colores, fuentes, espacios
4. Toma nota de las interacciones

### Paso 2: Implementar en la Pantalla
```typescript
// Abre src/screens/ScreenName.tsx
// Reemplaza el contenido TODO con:

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootStackScreenProps } from '@types/navigation';
import { Container, Button, Input } from '@components/index';
import { Colors, spacing } from '@styles/theme';

type ScreenNameScreenProps = RootStackScreenProps<'ScreenName'>;

export const ScreenNameScreen = ({ navigation }: ScreenNameScreenProps) => {
  // Tu lógica aquí
  
  return (
    <Container scrollable safe>
      {/* Estructura del diseño de Figma */}
    </Container>
  );
};

const styles = StyleSheet.create({
  // Tus estilos aquí
});
```

### Paso 3: Usar Componentes Base
- Para botones: `<Button />`
- Para inputs: `<Input />`
- Para contenedores: `<Container />`
- Para carga: `<Loading />`

### Paso 4: Aplicar Estilos
```typescript
// Importa tema y estilos
import { Colors, spacing } from '@styles/theme';

// Usa en StyleSheet
const styles = StyleSheet.create({
  header: {
    marginTop: spacing['3xl'],
    marginBottom: spacing['3xl'],
  },
  // ... más estilos
});
```

### Paso 5: Agregar Lógica
- Validaciones: `validateEmail()`, `validatePassword()`
- API: `apiService.login()`, `apiService.register()`
- Storage: `storageService.saveToken()`, `getToken()`
- Navegación: `navigation.navigate('ScreenName')`

### Paso 6: Probar
```bash
npm start
# Presiona i (iOS) o a (Android)
```

## 📋 Checklist de Implementación

```markdown
### LoginScreen
- [ ] Inputs de email y contraseña
- [ ] Validación de formulario
- [ ] Conectar con apiService.login()
- [ ] Mostrar errores
- [ ] Loading state
- [ ] Links a Register y ForgotPassword

### RegisterScreen
- [ ] Inputs de nombre, email, contraseña
- [ ] Validación de fortaleza de contraseña
- [ ] Checkbox de términos
- [ ] Conectar con apiService.register()
- [ ] Manejo de errores

### ForgotPasswordScreen
- [ ] Input de email
- [ ] Petición al backend
- [ ] Mensaje de éxito/error
- [ ] Navegación a ResetPassword

### ResetPasswordScreen
- [ ] Inputs de nueva contraseña
- [ ] Validación
- [ ] Petición al backend
- [ ] Volver a Login

### EmailVerificationScreen
- [ ] Inputs para código (6 dígitos)
- [ ] Petición de verificación
- [ ] Link para reenviar código
- [ ] Manejo de timeout

### TwoFactorAuthScreen
- [ ] Inputs para código 2FA
- [ ] Opción de código de respaldo
- [ ] Validación
- [ ] Petición al backend

### BiometricAuthScreen
- [ ] Integración con sistema biométrico
- [ ] Fallback a contraseña
- [ ] Manejo de permisos

### PasswordStrengthScreen
- [ ] Input con validación en vivo
- [ ] Barra de fortaleza
- [ ] Indicadores de requisitos
- [ ] Cálculo de fortaleza

### HomeScreen
- [ ] Datos del usuario
- [ ] Acceso a otras pantallas
- [ ] Logout

### ProfileScreen
- [ ] Datos del usuario
- [ ] Opción de editar
- [ ] Cambiar contraseña

### SettingsScreen
- [ ] Opciones configurables
- [ ] Botón de logout
- [ ] Links a términos y privacidad

### TermsConditionsScreen / PrivacyPolicyScreen
- [ ] Contenido scrollable
- [ ] Botones de aceptación
```

## 🔗 Links Útiles

- **Figma File Key**: `jkMb8x5q2g5i3G6JKD8QsG`
- **Base URL Figma**: `https://www.figma.com/design/jkMb8x5q2g5i3G6JKD8QsG/Prototipos-de-bajo-nivel-del-proyecto`

## 💡 Sugerencias

1. **Implementa una pantalla a la vez** - Así evitas problemas
2. **Usa los componentes base** - Mantiene consistencia
3. **Sigue el sistema de temas** - Colors, spacing, typography
4. **Prueba en ambas plataformas** - iOS y Android
5. **Maneja errores apropiadamente** - Muestra mensajes claros

---

¡Listo para empezar! Elige un diseño y comienza a implementar. 🎨✨
