import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '@context/AuthContext';
import { RootNavigator } from '@navigation/RootNavigator';
import { theme } from '@styles/theme';

const initialState = {
  isLoading: true,
  isSignout: false,
  userToken: null,
};

const authReducer = (
  state: any,
  action: { type: string; payload?: any }
) => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        isLoading: false,
        userToken: null,
      };
    case 'SIGN_IN':
      return {
        ...state,
        isSignout: false,
        userToken: 'dummy-auth-token',
      };
    case 'SIGN_UP':
      return {
        ...state,
        isSignout: false,
        userToken: 'dummy-auth-token',
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isSignout: true,
        userToken: null,
      };
    default:
      return state;
  }
};

export default function App() {
  const [state, dispatch] = React.useReducer(authReducer, initialState);

  React.useEffect(() => {
    bootstrapAsync();
  }, []);

  const bootstrapAsync = async () => {
    // TODO: Restore token from storage
    dispatch({ type: 'RESTORE_TOKEN' });
  };

  const authContext = React.useMemo(
    () => ({
      signIn: async (credentials) => {
        dispatch({ type: 'SIGN_IN', payload: credentials });
      },
      signUp: async (userInfo) => {
        dispatch({ type: 'SIGN_UP', payload: userInfo });
      },
      signOut: async () => {
        dispatch({ type: 'SIGN_OUT' });
      },
    }),
    []
  );

  return (
    <SafeAreaProvider>
      <AuthContext.Provider value={authContext}>
        <NavigationContainer theme={theme}>
          <RootNavigator state={state} />
        </NavigationContainer>
      </AuthContext.Provider>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
