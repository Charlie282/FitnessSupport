export const env = {
  baseUrl: import.meta.env.VITE_BASE_URL || 'http://localhost:3000',
  appUrl: import.meta.env.VITE_APP_URL || 'http://localhost:3000',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://unwainscoted-untoadying-gisela.ngrok-free.dev/api',
  socketUrl: import.meta.env.VITE_SOCKET_URL || 'https://unwainscoted-untoadying-gisela.ngrok-free.dev',
  appName: import.meta.env.VITE_APP_NAME || 'FitnessSupport',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD
}