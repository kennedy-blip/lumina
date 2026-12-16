import type { CapacitorConfig } from "@capacitor/cli";

/**
 * LUMINA — Capacitor configuration.
 *
 * The web build is produced by `npm run build:mobile`, which runs
 * `CAPACITOR_BUILD=1 next build` (static export into `out/`) and then syncs
 * the bundle into the native project.
 *
 * See docs/ANDROID_APK.md for the full APK generation guide.
 */
const config: CapacitorConfig = {
  appId: "app.lumina.workspace",
  appName: "Lumina",
  webDir: "out",
  backgroundColor: "#050816",
  server: {
    // `https` keeps secure-context APIs (crypto, service workers) available
    // inside the WebView.
    androidScheme: "https",
    iosScheme: "capacitor",
  },
  android: {
    backgroundColor: "#050816",
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  ios: {
    backgroundColor: "#050816",
    contentInset: "always",
    allowsLinkPreview: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1800,
      launchAutoHide: false, // hidden from the app once the UI has hydrated
      backgroundColor: "#050816",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      overlaysWebView: true,
      style: "DARK",
      backgroundColor: "#00000000",
    },
    Keyboard: {
      resize: "none", // the layout handles keyboard insets itself
      resizeOnFullScreen: true,
    },
  },
};

export default config;
