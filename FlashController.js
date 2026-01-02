import { NativeModules } from "react-native";

export default {
  turnOn() {
    NativeModules.FlashlightModule.startService();
  },
  turnOff() {
    NativeModules.FlashlightModule.stopService();
  },
};
