import KeyboardAvoidingContainer from "@/components/containers/KeyboardAvoidingContainer";
import TextInput from "@/components/inputs/TextInput";
import { AdminApp_Auth_login } from "@/graphql/users/AdminApp_Auth_login";
import { useSession } from "@/hooks/auth.ctx";
import { useMutation } from "@apollo/client/react";
import { yupResolver } from "@hookform/resolvers/yup";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Image,
  Keyboard,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, Spinner, Text, useWindowDimensions } from "tamagui";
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
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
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

          <TouchableOpacity onPress={() => router.push("/forget-password")}>
            <Text style={styles.forgotPassword}>Şifreni mi unuttun?</Text>
          </TouchableOpacity>

          <Button
            style={styles.button}
            onPress={handleSubmit(onSubmit)}
            icon={loading ? () => <Spinner /> : undefined}
          >
            <Text style={styles.buttonText}> Giriş Yap</Text>
          </Button>

          <Text style={styles.footerText}>
            Şifrenimi unuttun ?{" "}
            <Text
              onPress={() => router.replace("/forget-password")}
              style={styles.link}
            >
              Buraya tıklayın
            </Text>
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingContainer>
  );
}

const styles = StyleSheet.create({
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
  footerText: {
    marginTop: 24,
    fontSize: 14,
    color: "#666",
  },
  link: {
    color: "#000",
    fontWeight: "600",
  },
  button: {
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
  forgotPassword: {
    width: "100%",
    textAlign: "right",
    marginBottom: 25,
    color: "#666",
    fontSize: 13,
  },
});
