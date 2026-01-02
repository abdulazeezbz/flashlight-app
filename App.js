import React, { useState } from "react";
import { View, Pressable, StyleSheet, Animated } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

import { activateKeepAwakeAsync, deactivateKeepAwakeAsync } from 'expo-keep-awake';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [torchOn, setTorchOn] = useState(false);

  const glowAnim = new Animated.Value(1);

  
  const toggleTorch = async () => {
  setTorchOn(!torchOn);

  if (!torchOn) {
    await activateKeepAwakeAsync(); // keeps screen awake
  } else {
    await deactivateKeepAwakeAsync(); // allow screen to sleep
  }

  Animated.sequence([
    Animated.timing(glowAnim, { toValue: 1.3, duration: 150, useNativeDriver: true }),
    Animated.timing(glowAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
  ]).start();
};


  if (!permission) return <View />;
  if (!permission.granted)
    return <Pressable onPress={requestPermission}><Text>Allow Camera</Text></Pressable>;

  return (
    <View style={styles.container}>

      {/* Hidden Camera (enables flashlight) */}
      <CameraView
        enableTorch={torchOn}
        style={styles.hiddenCamera}
        facing="back"
      />

      {/* Torch UI Button */}
      <Pressable onPress={toggleTorch} style={styles.center}>
        <Animated.View
          style={[
            styles.circle,
            {
              backgroundColor: torchOn ? "#FFD93D" : "#333",
              transform: [{ scale: glowAnim }],
              shadowOpacity: torchOn ? 0.9 : 0.3,
              shadowColor: torchOn ? "#FFEA80" : "#000",
            },
          ]}
        />
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  hiddenCamera: {
    width: 1,
    height: 1,
    position: "absolute",
    top: -100, // fully off-screen
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    width: 150,
    height: 150,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: "#555",
    shadowRadius: 20,
    elevation: 20,
  },
});
