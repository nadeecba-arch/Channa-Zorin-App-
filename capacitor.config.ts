import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.channazorin.ai',
  appName: 'Channa Zorin AI',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
