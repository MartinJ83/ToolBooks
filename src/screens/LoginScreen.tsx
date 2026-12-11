// 1. external packages
import { useState } from "react";
import { Alert, Text, View, StyleSheet } from "react-native";
// 2. components, hooks
import AppButton from "../component/AppButton";
import ErrorMessage from "../component/ErrorMessage";
import InputFields from "../component/InputFields";
import Screen from "../component/Screen";
import SocialButton from "../component/SocialButton";
import { useFormError } from "../hooks/useFormError";
import { useAuth } from "../context/AuthContext";
// 3. data, types, styles, texts
import { findOrCreateSocialUser, validateLogin } from "../data/auth";
import { signInWithFacebook } from "../data/facebookAuth";
import { colors } from "../theme/colors";
import { commonStyles } from "../theme/commonStyles";
import { strings } from "./strings";
// 4. screens
import CreateNewAccount from "./CreateNewAccount";
import AppModal from "../component/AppModal";

const LoginScreen = () => {
  const [email, setEmail] = useState<string>("");
  const { error, setError, clearOnChange } = useFormError();
  const { login } = useAuth();
  const [signupVisible, setSignupVisible] = useState(false);
  const closeSignup = () => { setSignupVisible(false); setEmail(""); };
  const openSignup = () => setSignupVisible(true);
  const [facebookBusy, setFacebookBusy] = useState(false); // waiting for Facebook?

  // Opens Facebook's login page; when it comes back, log in as that person (made on first login)
  const handleFacebook = async () => {
    setFacebookBusy(true);
    const result = await signInWithFacebook();
    setFacebookBusy(false);

    if (result.ok) {
      login(findOrCreateSocialUser(result.profile));
    } else if (result.reason === "notConfigured") {
      Alert.alert(strings.auth.facebookNotSetUpTitle, strings.auth.facebookNotSetUp);
    } else if (result.reason === "noEmail") {
      Alert.alert(strings.auth.facebookFailedTitle, strings.auth.facebookNoEmail);
    } else if (result.reason === "error") {
      Alert.alert(strings.auth.facebookFailedTitle, result.message ?? strings.auth.facebookFailed);
    } // canceled: the person closed the window, nothing to say
  };

  const handleLogin = () => {
    const result = validateLogin(email);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    login(result.user);
  };

  return (

    <Screen text={strings.common.welcome(strings.login.title)} brand>
      <View style={commonStyles.form}>
        <InputFields
          type="email"
          placeholder={strings.common.emailPlaceholder}
          value={email}
         onChangeText={clearOnChange(setEmail)}
        />
        <ErrorMessage message={error} />
      </View>
      
        <AppButton onPress={handleLogin} title={strings.login.loginButton} color={colors.primary} />

      {/* ── or ── */}
      <View style={styles.orRow}>
        <View style={styles.orLine} />
        <Text style={styles.orText}>{strings.login.or}</Text>
        <View style={styles.orLine} />
      </View>

      <SocialButton
        title={strings.login.facebook}
        icon="logo-facebook"
        color={colors.facebook}
        onPress={handleFacebook}
        busy={facebookBusy}
      />
    
      <Text style={styles.footer}>
        {strings.login.noAccount}{" "}
        <Text style={styles.link} onPress={openSignup}>
          {strings.login.signUpLink}
        </Text>
      </Text>
      <AppModal
        visible={signupVisible}
        onClose={closeSignup}
      >
        <CreateNewAccount
          onCreated={(user) => {
            setSignupVisible(false);
            setEmail(user.email);
          }}
          onClose={closeSignup}
        />
      </AppModal>
      
    
    
    </Screen>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({

  orRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 18,
  },
  orLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  orText: {
    color: colors.textMuted,
    fontSize: 13,
  },
  footer: {
    marginTop: 28,
    textAlign: "center",
    fontSize: 14,
    color: colors.textMuted,
  },
  link: {
    color: colors.link,
    fontWeight: "700",
  },
});