import { Stack } from "expo-router";
import "./globals.css";
import { StatusBar } from "react-native";
import { AuthProvider } from "@/hooks/useAuth";

export default function RootLayout() {
  return (
      <AuthProvider>
          <>
              <StatusBar hidden={true} />
              <Stack>
                  <Stack.Screen
                      name="splash"
                      options={{ headerShown: false }}
                  />
                  <Stack.Screen
                      name="auth/loginScreen"
                      options={{ headerShown: false }}
                  />
                  <Stack.Screen
                      name="auth/registrationScreen"
                      options={{ headerShown: false }}
                  />
                  <Stack.Screen
                      name="(tabs)"
                      options={{ headerShown: false }}
                  />
                  <Stack.Screen
                      name="horoscope/[id]"
                      options={{ headerShown: false }}
                  />
              </Stack>
          </>
      </AuthProvider>
  );
}