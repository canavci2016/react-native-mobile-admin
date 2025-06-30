import ButtonWithoutFeedback from "@/components/buttons/ButtonWithoutFeedback";
import KeyboardAvoidingContainer from "@/components/containers/KeyboardAvoidingContainer";
import LoadingOverlay from "@/components/feedbacks/LoadingOverlay";
import TextInput from "@/components/inputs/TextInput";
import { AdminApp_Auth_login } from "@/graphql/users/AdminApp_Auth_login";
import { useMutation } from "@apollo/client";
import { yupResolver } from "@hookform/resolvers/yup";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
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
  const router = useRouter();
  const [loginUser, { loading, error }] = useMutation(AdminApp_Auth_login);
  const { width } = useWindowDimensions();

  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        router.replace("/tabs");
      }
    };

    checkAuth();
  }, [router]);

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
    })
      .then(async (res) => {
        if (res.data?.AdminApp_Auth_login) {
          await AsyncStorage.setItem(
            "token",
            res.data?.AdminApp_Auth_login?.access_token
          );
          await AsyncStorage.setItem(
            "role",
            res.data?.AdminApp_Auth_login?.role
          );
          router.replace("/tabs");
        }
      })
      .catch((err) => console.log(err.message, "err"));
  };

  return (
    <KeyboardAvoidingContainer>
      {loading && <LoadingOverlay />}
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
    </KeyboardAvoidingContainer>
  );
}
