import KeyboardAvoidingContainer from "@/components/containers/KeyboardAvoidingContainer";
import TextInput from "@/components/inputs/TextInput";
import { BasicErrorDisplay } from "@/components/shared/basic-error";
import { AdminApp_Auth_Register } from "@/hooks/admin/useAdminAppAuthRegister";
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
  name: yup.string().required("Zorunlu alan"),
  userName: yup.string().required("Zorunlu alan"),
  password: yup.string().required("Zorunlu alan"),
  email: yup.string().required("Zorunlu alan"),
});

type FormType = {
  name: string;
  userName: string;
  password: string;
  email: string;
};

export default function Login() {
  const { signIn } = useSession();
  const router = useRouter();
  const [registerCompany, { loading, error }] = useMutation(
    AdminApp_Auth_Register
  );
  const { width } = useWindowDimensions();

  const { handleSubmit, control } = useForm<FormType>({
    defaultValues: {
      name: "",
      userName: "",
      password: "",
      email: "",
    },
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (values: FormType) => {
    registerCompany({
      variables: {
        payload: {
          name: values.name,
          userName: values.userName,
          password: values.password,
          email: values.email,
        },
      },
    }).then(async (res) => {
      const auth = res.data?.AdminApp_Auth_Register;
      if (auth) {
        signIn(auth.access_token);
        await AsyncStorage.setItem("role", auth.role);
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
          <Text style={styles.title}>Şirket Hesabı Oluştur</Text>

          <Controller
            name="name"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextInput
                {...field}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                placeholder="Name"
                error={error?.message}
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextInput
                {...field}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                placeholder="Email"
                error={error?.message}
              />
            )}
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

          <BasicErrorDisplay error={error} />

          <TouchableOpacity onPress={() => router.push("/forget-password")}>
            <Text style={styles.forgotPassword}>Şifreni mi unuttun?</Text>
          </TouchableOpacity>

          <Button
            style={styles.button}
            onPress={handleSubmit(onSubmit)}
            icon={loading ? () => <Spinner /> : undefined}
          >
            <Text style={styles.buttonText}> Hesap Oluştur</Text>
          </Button>

          <Text style={styles.footerText}>
            Zaten bir hesabın var mı?{" "}
            <Text onPress={() => router.replace("/login")} style={styles.link}>
              Giriş Yap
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
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
    color: "#111",
  },
});
