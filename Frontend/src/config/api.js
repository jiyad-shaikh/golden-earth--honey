/**
 * API configuration. While VITE_API_URL is unset the app runs entirely on
 * local sample data. Set it (e.g. in .env) when the Express backend exists.
 */
export const API_BASE_URL = import.meta.env?.VITE_API_URL ?? '';
export const USE_LOCAL_DATA = !API_BASE_URL;
