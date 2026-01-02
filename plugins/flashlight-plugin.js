const { withAndroidManifest, createRunOncePlugin } = require("expo/config-plugins");

function withFlashlightService(config) {
  return withAndroidManifest(config, (c) => {
    const app = c.modResults.manifest.application[0];
    // Add the flashlight service if it doesn't exist
    app.service = [
      ...(app.service || []),
      {
        $: {
          "android:name": "com.flash.service.FlashlightService",
          "android:exported": "false",
        },
      },
    ];
    return c;
  });
}

module.exports = createRunOncePlugin(withFlashlightService, "flashlight-plugin", "1.0.0");
