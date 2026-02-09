<script setup lang="ts">
import { computed } from 'vue';
import { useConfig } from '@/composables/useConfig';
import type { BannerConfig } from '@/types/config';

const props = defineProps<{
  projectId: string;
}>();

const { config, isLoading, isError } = useConfig<BannerConfig>(props.projectId, 'CommonBanner');

const bannerStyle = computed(() => {
  if (config.value) {
    return {
      '--banner-height': config.value.height || '70vh',
      '--banner-bg-color': config.value.backgroundColor || '#f0f4f8',
      '--title-color': config.value.title.color || '#1a202c',
      '--title-font-size': config.value.title.fontSize || '3rem',
      '--subtitle-color': config.value.subtitle?.color || '#4a5568',
      '--subtitle-font-size': config.value.subtitle?.fontSize || '1.25rem',
    };
  }
  return {};
});

const backgroundStyle = computed(() => {
  if (config.value?.backgroundImage) {
    return { backgroundImage: `url(${config.value.backgroundImage})` };
  }
  return {};
});
</script>

<template>
  <!-- Loading State: Skeleton -->
  <div v-if="isLoading" class="banner-skeleton">
    <div class="skeleton-content">
      <div class="skeleton-title"></div>
      <div class="skeleton-subtitle"></div>
      <div class="skeleton-button"></div>
    </div>
  </div>

  <!-- Error or No Config State: Fallback -->
  <div v-else-if="isError || !config" class="banner-fallback">
    <h1>Welcome to Our Website</h1>
    <p>Discover amazing things.</p>
  </div>

  <!-- Success State -->
  <header
    v-else
    class="banner"
    :style="bannerStyle"
  >
    <div 
      class="banner-background" 
      v-if="config.backgroundImage" 
      v-lazy-load="config.backgroundImage"
      :style="backgroundStyle"
    ></div>
    <div class="banner-overlay"></div>
    <div class="banner-content">
      <h1 class="title">{{ config.title.text }}</h1>
      <p v-if="config.subtitle" class="subtitle">{{ config.subtitle.text }}</p>
      <div v-if="config.buttons && config.buttons.length > 0" class="buttons">
        <a
          v-for="(button, index) in config.buttons"
          :key="index"
          :href="button.url"
          :target="button.target || '_self'"
          class="btn"
          :style="{ backgroundColor: button.color }"
        >{{ button.text }}</a>
      </div>
      <audio 
        v-if="config.audio" 
        :autoplay="config.audio.autoplay" 
        controls 
        v-lazy-load="config.audio.url"
      >
        Your browser does not support the audio element.
        <source :data-src="config.audio.url" type="audio/mpeg">
      </audio>
    </div>
  </header>
</template>


<style scoped>
.banner, .banner-fallback, .banner-skeleton {
  height: var(--banner-height, 70vh);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  color: white;
  overflow: hidden;
  background-color: var(--banner-bg-color, #f0f4f8);
  box-sizing: border-box;
}

.banner-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  z-index: 1;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 2;
}

.banner-content {
  position: relative;
  z-index: 3;
  padding: 2rem;
}

.title {
  color: var(--title-color);
  font-size: var(--title-font-size);
  font-weight: 700;
  margin: 0;
}

.subtitle {
  color: var(--subtitle-color);
  font-size: var(--subtitle-font-size);
  margin: 1rem 0 2rem;
}

.buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  color: white;
  background-color: #007bff;
  transition: transform 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
}

audio {
  margin-top: 2rem;
  max-width: 100%;
}

/* Skeleton */
.banner-skeleton {
  background-color: #e0e0e0;
}
.skeleton-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}
.skeleton-title, .skeleton-subtitle, .skeleton-button {
  animation: skeleton-loading 1.5s infinite ease-in-out;
  border-radius: 4px;
}
.skeleton-title {
  width: 400px;
  height: 48px;
}
.skeleton-subtitle {
  width: 300px;
  height: 24px;
}
.skeleton-button {
  width: 120px;
  height: 48px;
}

@keyframes skeleton-loading {
  0% { background-color: #cacaca; }
  50% { background-color: #e0e0e0; }
  100% { background-color: #cacaca; }
}

/* Fallback */
.banner-fallback {
  background-color: #2c3e50;
  color: white;
  text-align: center;
}
</style>
