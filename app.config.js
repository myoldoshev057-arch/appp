export default {
  expo: {
    name: "Territory Runner Pro",
    slug: "territory-runner-pro",
    scheme: "territoryrunner",
    version: "1.1.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    ios: {
      bundleIdentifier: "com.territoryrunner.pro",
      supportsTablet: false,
      infoPlist: {
        NSLocationWhenInUseUsageDescription:
          "Your location is used to track runs and capture territory.",
        NSLocationAlwaysAndWhenInUseUsageDescription:
          "Your location is used during active runs in foreground."
      }
    },
    android: {
      package: "com.territoryrunner.pro",
      permissions: [
        "ACCESS_COARSE_LOCATION",
        "ACCESS_FINE_LOCATION",
        "ACCESS_BACKGROUND_LOCATION",
        "FOREGROUND_SERVICE"
      ]
    },
    plugins: [
      [
        "expo-location",
        {
          locationWhenInUsePermission:
            "Your location is used to track runs and capture territory.",
          isAndroidBackgroundLocationEnabled: true,
          isIosBackgroundLocationEnabled: true
        }
      ],
      [
        "@rnmapbox/maps",
        {
          RNMapboxMapsDownloadToken: process.env.MAPBOX_DOWNLOADS_TOKEN
        }
      ]
    ]
  }
};
