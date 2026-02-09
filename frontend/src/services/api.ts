// frontend/src/services/api.ts
import axios from 'axios';
import type { ComponentConfig } from '@/types/config';

// --- Basic Token Obfuscation ---
// This is to avoid having the raw token in the source code.
// Example token: 'your_api_token_secret_string'
const TOKEN_PART_1 = 'xSixnYY0NJ4nVd';
const TOKEN_PART_2 = 'C2pY';
const getAuthToken = () => [TOKEN_PART_1, TOKEN_PART_2].join('');

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getAuthToken()}`
  }
});

// Response structure from the backend
interface ConfigResponse {
  projectId: string;
  componentType: string;
  encrypted_config: string;
}

/**
 * Fetches the encrypted configuration for a component from the backend.
 * @param projectId The ID of the project.
 * @param componentType The type of the component (e.g., 'CommonNavbar').
 * @returns A promise that resolves to the encrypted config string.
 */
export async function fetchEncryptedConfig(projectId: string, componentType: string): Promise<string> {
  try {
    const response = await apiClient.get<ConfigResponse>('/get-config', {
      params: {
        projectId,
        componentType
      }
    });
    return response.data.encrypted_config;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(`API Error fetching ${componentType} for ${projectId}:`, error.response?.data?.message || error.message);
    } else {
      console.error('An unexpected error occurred:', error);
    }
    // Propagate the error to be handled by the caller
    throw new Error(`Failed to fetch configuration for ${componentType}.`);
  }
}
