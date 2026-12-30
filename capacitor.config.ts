import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.academypct.app',
  appName: 'أكاديمية إبداع قلم',
  webDir: 'out',
  server: {
    url: 'https://academy-pct.vercel.app',
    cleartext: true
  }
};

export default config;
