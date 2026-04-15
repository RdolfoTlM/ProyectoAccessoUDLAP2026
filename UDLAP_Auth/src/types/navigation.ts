export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  ResetPassword: { email: string };
  EmailVerification: { email: string };
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  TwoFactorAuth: undefined;
  BiometricAuth: undefined;
  PasswordStrength: undefined;
  TermsConditions: undefined;
  PrivacyPolicy: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = {
  navigation: any;
  route: {
    key: string;
    name: T;
    params: RootStackParamList[T];
  };
};
