import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import KeyboardAvoidingContainer from "@/components/containers/KeyboardAvoidingContainer";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import TextInput from "@/components/inputs/TextInput";
import { AdminApp_Auth_login } from "@/graphql/users/AdminApp_Auth_login";
import { useSession } from "@/hooks/auth.ctx";
import { useMutation } from "@apollo/client/react";
import { yupResolver } from "@hookform/resolvers/yup";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, StyleSheet } from "react-native";
import { Text, useWindowDimensions, View } from "tamagui";
import * as yup from "yup";

const loginSchema = yup.object().shape({
  userName: yup.string().required("Zorunlu alan"),
  password: yup.string().required("Zorunlu alan"),
});

type FormType = {
  userName: string;
  password: string;
};

export default function Login() {
  const { signIn } = useSession();
  const router = useRouter();
  const [loginUser, { loading, error }] = useMutation<any>(AdminApp_Auth_login);
  const { width } = useWindowDimensions();

  const { handleSubmit, control } = useForm<FormType>({
    defaultValues: {
      userName: "",
      password: "",
    },
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (values: FormType) => {
    loginUser({
      variables: { userName: values.userName, password: values.password },
    }).then(async (res) => {
      if (res.data?.AdminApp_Auth_login) {
        signIn(res.data?.AdminApp_Auth_login.access_token);
        await AsyncStorage.setItem("role", res.data?.AdminApp_Auth_login?.role);
        router.replace("/tabs");
      }
    });
  };

  return (
    <KeyboardAvoidingContainer>
      {loading && <LoadingOverlay />}
      <Image
        source={require("../assets/images/logo.png")} // put your logo inside assets folder
        style={styles.logo}
      />
      <Controller
        name="userName"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <TextInput
            {...field}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Username"
            error={error?.message}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <TextInput
            {...field}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Password"
            secureTextEntry
            error={error?.message}
          />
        )}
      />

      {error && (
        <View style={{ marginBottom: 20, width: width * 0.8 }}>
          <Text style={{ color: "red", textAlign: "left" }}>
            {error.message}
          </Text>
        </View>
      )}

      <ButtonWithoutFeedback
        onPress={handleSubmit(onSubmit)}
        text="Giriş Yap"
      />

      <Text style={styles.footerText}>
        Şifrenimi unuttun ?{" "}
        <Text
          onPress={() => router.replace("/forget-password")}
          style={styles.link}
        >
          Buraya tıklayın
        </Text>
      </Text>
    </KeyboardAvoidingContainer>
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
    color: "white",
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
