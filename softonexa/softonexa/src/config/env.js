/**
 * Frontend Environment Configuration
 * Centralized loader for environment variables with safe defaults.
 */

export const ENV = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'SOFTONEXA',
  APP_ENV: import.meta.env.VITE_APP_ENV || 'development',
  USE_LOCAL_STORAGE: import.meta.env.VITE_USE_LOCAL_STORAGE !== 'false',
  IS_PROD: import.meta.env.PROD,
  IS_DEV: import.meta.env.DEV,
}

export default ENV

