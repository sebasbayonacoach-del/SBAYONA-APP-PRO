import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.bayona.fit',
  appName: 'BAYONA',
  webDir: 'web-build',
  server: { androidScheme: 'https' },
  android: {
    allowMixedContent: false,
  },
  ios: {
    contentInset: 'automatic',
    // Info.plist (lo genera cap add ios / lo editas en Xcode):
    // NSCameraUsageDescription: "Analiza tu postura en tu dispositivo para contar
    //   repeticiones y conducir tu personaje. El vídeo nunca sale de tu móvil."
  },
  plugins: {
    // Android 16 enforces edge-to-edge. Capacitor injects actual system insets,
    // including for WebViews whose CSS env(safe-area-inset-*) is unreliable.
    SystemBars: { insetsHandling: 'css' },
    SplashScreen: { launchShowDuration: 800, backgroundColor: '#000000' },
  },
};

export default config;
