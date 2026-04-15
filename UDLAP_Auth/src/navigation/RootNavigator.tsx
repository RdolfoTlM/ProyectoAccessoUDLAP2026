import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@types/navigation';
import { AuthState } from '@types/auth';
import { LoginScreen } from '@screens/LoginScreen';
import { RegisterScreen } from '@screens/RegisterScreen';
import { HomeScreen } from '@screens/HomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

interface RootNavigatorProps {
  state: AuthState;
}

export const RootNavigator = ({ state }: RootNavigatorProps) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      {state.isLoading ? (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            animationTypeForReplace: state.isSignout ? 'pop' : 'fade',
          }}
        />
      ) : state.userToken == null ? (
        // Auth Stack
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              animationTypeForReplace: state.isSignout ? 'pop' : 'fade',
            }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
          />
        </>
      ) : (
        // App Stack
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
      )}
    </Stack.Navigator>
  );
};
