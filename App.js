import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [torchOn, setTorchOn] = useState(false);

  if (!permission?.granted) {
    return <Button title="Allow Camera" onPress={requestPermission} />;
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        flash={torchOn ? "torch" : "off"} // JS version, no TypeScript needed
      />

      <View style={styles.buttonContainer}>
        <Button
          title={torchOn ? "Turn Off" : "Turn On"}
          onPress={() => setTorchOn(!torchOn)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  buttonContainer: { padding: 20 },
});
