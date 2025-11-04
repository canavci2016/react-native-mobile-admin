import { AdminApp_Auth_ForgetPassword } from "@/hooks/admin/useAdminAuthForgetPassword";
import { useLazyQuery } from "@apollo/client/react";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { Button, Spinner } from "tamagui";
import ToastManager, { Toast } from 'toastify-react-native';



export default function ForgetPasswordScreen() {
  const router = useRouter();
  const [forgetPassword, { loading, error, data }] = useLazyQuery(AdminApp_Auth_ForgetPassword);

  const [username, setUsername] = useState("");

  const handleForgetPassword = () => {
    if (!username) {
      Toast.error("kullanıcı adı dolu olmalıdır");

      return;
    }

    forgetPassword({
      variables: { userNameOrEmail: username },
    })
      .then(async (res) => {
        console.log(res);
        Toast.success("Şifre sıfırlama talimatları e-posta adresinize gönderildi.");
      })
      .catch((err) => Toast.error("hata oluştu : " + err.message));
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.rootContainer}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <ToastManager />
          {/* Company Logo */}
          <Image
            source={require("../assets/images/logo.png")} // put your logo inside assets folder
            style={styles.logo}
          />

          {/* Title */}
          <Text style={styles.title}>Şifremi Unuttum</Text>

          {/* Username Input */}
          <TextInput
            style={styles.input}
            placeholder="Kullanıcı adı veya şifre"
            placeholderTextColor="#999"
            value={username}
            onChangeText={setUsername}
          />

          {/* Sign In Button */}
          <Button style={styles.button}
            onPress={handleForgetPassword}
            icon={loading ? () => <Spinner /> : undefined}
          >
            <Text style={styles.buttonText}>Şifremi Sıfırla</Text>
          </Button>

          <Text style={styles.footerText}>
            Giriş Yap <Text onPress={() => router.replace("/login")} style={styles.link}>Buraya tıklayın</Text>
          </Text>

          {/* Footer */}
        </View >
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView >
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
    color: "#111",
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#fafafa",
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#000",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    color: 'white',
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footerText: {
    marginTop: 24,
    fontSize: 14,
    color: "#666",
  },
  link: {
    color: "#000",
    fontWeight: "600",
  },
});
