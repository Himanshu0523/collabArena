export const env = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  socketUrl: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000',
  appName: import.meta.env.VITE_APP_NAME || 'CodeBattle',
  ENABLE_AI: import.meta.env.VITE_ENABLE_AI === 'true',
  isProduction: import.meta.env.PROD,
  isDevelopment: import.meta.env.DEV,
};