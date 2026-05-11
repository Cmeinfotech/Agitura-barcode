/**
 * Backend API base URL (path should end with /api).
 * Using your PC's specific IP: 192.168.100.105
 */
//export const API_BASE_URL = 'http://192.168.100.105:5000/api';
export const API_BASE_URL = 'https://agitura-backend.onrender.com/api';

export function resolveApiUrl(): string {
  return API_BASE_URL;
}
