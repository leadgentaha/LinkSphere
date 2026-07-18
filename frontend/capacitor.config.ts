import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.linksphere.app',
  appName: 'LinkSphere',
  webDir: 'dist',
  android: {
    // Allow the WebView to render edge-to-edge behind the status bar
    // so env(safe-area-inset-*) values are properly reported
    allowMixedContent: true
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
