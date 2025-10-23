import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import * as haptics from "expo-haptics";
import { useFocusEffect, useRouter } from "expo-router";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const Home = () => {
  // Initial button dimensions and border radius
  const router = useRouter();
  const btnWidth = useSharedValue(220);
  const btnHeight = useSharedValue(56);
  const btnBorderRadius = useSharedValue(28);

  const [expanded, setExpanded] = React.useState(false);

  const animatedBtnStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: (SCREEN_WIDTH - btnWidth.value) / 2,
    top: (SCREEN_HEIGHT - btnHeight.value) / 2,
    width: btnWidth.value,
    height: btnHeight.value,
    borderRadius: btnBorderRadius.value,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 12,
    shadowColor: "#D91D1D",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  }));

  const handleAnimate = () => {
    if (!expanded) {
      haptics.impactAsync(haptics.ImpactFeedbackStyle.Medium);
      btnWidth.value = withTiming(SCREEN_WIDTH, { duration: 750 });
      btnHeight.value = withTiming(SCREEN_HEIGHT, { duration: 750 });
      btnBorderRadius.value = withTiming(0, { duration: 750 });
      setTimeout(() => {
        setExpanded(true);
        router.push("/modelViewHome");
      }, 800); // Hide label after animation
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      // Reset button state when screen is focused
      btnWidth.value = 220;
      btnHeight.value = 56;
      btnBorderRadius.value = 28;
      setExpanded(false);
    }, [])
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Image
        source={require("../assets/images/HomeScreenBackground.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      <View style={styles.overlay} />

      {/* Animated Button */}
      <Animated.View style={animatedBtnStyle}>
        {!expanded && (
          <TouchableOpacity
            onPress={handleAnimate}
            style={StyleSheet.absoluteFill}
            activeOpacity={0.85}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.getStartedText}>🚀 Get Started</Text>
            </View>
          </TouchableOpacity>
        )}
      </Animated.View>

      {/* Subtitle */}
      {!expanded && (
        <View style={styles.content}>
          <Text style={styles.subtitle}>
            Explore stunning 3D models and bring your ideas to life.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    backgroundColor: "rgba(0,0,0,0.4)",
    width: "100%",
    height: "100%",
  },
  content: {
    zIndex: 2,
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: 160,
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 32,
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0,0,0,0.20)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  buttonContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  getStartedText: {
    color: "#D91D1D",
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 1,
    textShadowColor: "#fff",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
});

export default Home;
