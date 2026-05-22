import { ROUTES, ROUTES_PATH } from "@/constants";
import { queryClient } from "@/lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import "@/config/googleSignin";
export default function RootLayout() {
  // const [initializing, setInitializing] = useState(true);
  // const onAuthStateChange = (user: FirebaseAuthTypes.User | null) => {
  //   if (initializing) {
  //     setInitializing(false);
  //   }
  // };

  // useEffect(() => {
  //   const subscriber = auth().onAuthStateChanged(onAuthStateChange);
  //   return subscriber; // unsubscribe on unmount
  // }, []);

  // if (initializing) {
  //   return (
  //     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
  //       <ActivityIndicator size="large" />
  //     </View>
  //   );
  // }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name={ROUTES.INDEX} options={{ headerShown: false }} />
        <Stack.Screen name={ROUTES.TABS} options={{ headerShown: false }} />
        <Stack.Screen name={ROUTES.auth.LOGIN} options={{ headerShown: false }} />
        <Stack.Screen name={ROUTES.auth.SIGNUP} options={{ headerShown: false }} />        
        <Stack.Screen name={ROUTES.ADD_PROJECT} options={{ headerShown: false }} />        
      </Stack>
      <Toast />
    </QueryClientProvider>
  );
}
