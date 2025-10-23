import { useEffect } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";

const Index = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/home");
  }, [router]);

  return (
    <View>
      <Text>Redirecting...</Text>
    </View>
  );
};

export default Index;
