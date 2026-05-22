// app/index.tsx

import { ROUTES_PATH } from "@/constants";
import { useGetAuth } from "@/hooks/queries/useGetAuth";
import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

const Index = () => {
  const { data, isLoading } = useGetAuth();
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  if (data?.uid) return <Redirect href={ROUTES_PATH.home} />;
  else return <Redirect href={ROUTES_PATH.auth.LOGIN} />;
};

export default Index;
