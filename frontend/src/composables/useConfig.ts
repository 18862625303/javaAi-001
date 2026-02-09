// frontend/src/composables/useConfig.ts
import { ref, onMounted, type Ref } from 'vue';
import { fetchEncryptedConfig } from '@/services/api';
import { decrypt } from '@/utils/crypto';
import type { ComponentConfig } from '@/types/config';

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

interface CacheItem {
  timestamp: number;
  encryptedConfig: string;
}

/**
 * A composable function to fetch, cache, and decrypt component configurations.
 *
 * @param projectId The ID of the project.
 * @param componentType The type of the component (e.g., 'CommonNavbar').
 * @returns An object with reactive refs for the component's config, loading state, and error state.
 */
export function useConfig<T extends ComponentConfig>(projectId: string, componentType: string) {
  const config: Ref<T | null> = ref(null);
  const isLoading = ref(true);
  const isError = ref(false);

  const cacheKey = `config-cache-${projectId}-${componentType}`;

  onMounted(async () => {
    try {
      // 1. Try to load from cache
      const cachedItemStr = localStorage.getItem(cacheKey);
      if (cachedItemStr) {
        const cachedItem: CacheItem = JSON.parse(cachedItemStr);
        // Check if cache is still valid
        if (Date.now() - cachedItem.timestamp < CACHE_TTL_MS) {
          const decryptedConfig = decrypt<T>(cachedItem.encryptedConfig);
          if (decryptedConfig) {
            config.value = decryptedConfig;
            isLoading.value = false;
            return; // Exit if loaded from cache successfully
          }
        }
      }

      // 2. If cache is invalid or not present, fetch from API
      const encryptedConfig = await fetchEncryptedConfig(projectId, componentType);
      
      // 3. Decrypt the fetched config
      const decryptedConfig = decrypt<T>(encryptedConfig);
      
      if (!decryptedConfig) {
        throw new Error('Decryption failed.');
      }
      
      config.value = decryptedConfig;
      
      // 4. Save the new encrypted config to cache
      const newCacheItem: CacheItem = {
        timestamp: Date.now(),
        encryptedConfig: encryptedConfig
      };
      localStorage.setItem(cacheKey, JSON.stringify(newCacheItem));

    } catch (error) {
      console.error(`Failed to load configuration for ${componentType}:`, error);
      isError.value = true;
    } finally {
      isLoading.value = false;
    }
  });

  return {
    config,
    isLoading,
    isError
  };
}
