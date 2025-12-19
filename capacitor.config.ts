import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.fitnesssupport.app',
  appName: 'FitnessSupport',
  webDir: 'dist',
  server: {
    cleartext: true
  },
  plugins: {
    EdgeToEdge: {
      backgroundColor: "#0f1419",     // your desired color
 
    }
  }
};

export default config;
