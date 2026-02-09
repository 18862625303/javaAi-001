<script setup lang="ts">
import { computed } from 'vue';
import { useConfig } from '@/composables/useConfig';
import type { FooterConfig } from '@/types/config';

const props = defineProps<{
  projectId: string;
}>();

const { config, isLoading, isError } = useConfig<FooterConfig>(props.projectId, 'CommonFooter');

const footerStyle = computed(() => {
  if (config.value) {
    return {
      '--footer-bg-color': config.value.backgroundColor || '#2c3e50',
      '--footer-text-color': config.value.textColor || '#ecf0f1',
      '--footer-link-color': config.value.linkColor || '#3498db',
    };
  }
  return {};
});
</script>

<template>
  <!-- Loading State: Skeleton -->
  <footer v-if="isLoading" class="footer-skeleton">
    <div class="skeleton-section"></div>
    <div class="skeleton-section"></div>
    <div class="skeleton-section"></div>
    <div class="skeleton-copyright"></div>
  </footer>

  <!-- Error or No Config State: Fallback -->
  <footer v-else-if="isError || !config" class="footer-fallback">
    <p>&copy; 2026 MyWebsite. All Rights Reserved.</p>
  </footer>

  <!-- Success State -->
  <footer v-else class="footer" :style="footerStyle">
    <div class="footer-content">
      <div v-for="(section, sIndex) in config.sections" :key="sIndex" class="footer-section">
        <h4 class="section-title">{{ section.title }}</h4>
        <ul>
          <li v-for="(link, lIndex) in section.links" :key="lIndex">
            <a :href="link.url" :target="link.target || '_self'" class="section-link">{{ link.text }}</a>
          </li>
        </ul>
      </div>
      <div v-if="config.qrCodes && config.qrCodes.length" class="footer-section">
        <div class="qr-codes">
          <div v-for="(qr, qIndex) in config.qrCodes" :key="qIndex" class="qr-code-item">
            <img v-lazy-load="qr.imageUrl" alt="QR Code" class="qr-image"/>
            <p>{{ qr.caption }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>{{ config.copyrightText }}</p>
      <div v-if="config.socials && config.socials.length" class="socials">
        <a v-for="(social, soIndex) in config.socials" :key="soIndex" :href="social.url" target="_blank" class="social-link">
          <!-- Simple text-based icon fallback -->
          {{ social.icon }}
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer, .footer-fallback, .footer-skeleton {
  background-color: var(--footer-bg-color, #2c3e50);
  color: var(--footer-text-color, #ecf0f1);
  padding: 3rem 2rem 1.5rem;
  box-sizing: border-box;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-section {
  flex: 1;
  min-width: 200px;
}

.section-title {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: #fff;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section li {
  margin-bottom: 0.5rem;
}

.section-link {
  color: var(--footer-link-color, #3498db);
  text-decoration: none;
  transition: opacity 0.3s;
}

.section-link:hover {
  opacity: 0.8;
}

.qr-codes {
  display: flex;
  gap: 1rem;
}
.qr-code-item {
  text-align: center;
}
.qr-image {
  width: 100px;
  height: 100px;
  background-color: white;
  padding: 5px;
  border-radius: 4px;
}
.qr-code-item p {
  font-size: 0.8rem;
  margin-top: 0.5rem;
}

.footer-bottom {
  padding-top: 1.5rem;
  text-align: center;
  font-size: 0.9rem;
}
.socials {
    margin-top: 0.5rem;
    display: flex;
    justify-content: center;
    gap: 1rem;
}
.social-link {
    color: var(--footer-text-color);
    text-decoration: none;
    font-size: 1.2rem;
}

/* Skeleton */
.footer-skeleton {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 2rem;
}
.skeleton-section, .skeleton-copyright {
    animation: skeleton-loading 1.5s infinite ease-in-out;
    border-radius: 4px;
    background-color: #3a4b5b;
}
.skeleton-section {
    flex: 1;
    min-width: 200px;
    height: 150px;
}
.skeleton-copyright {
    width: 80%;
    height: 20px;
    margin: 2rem auto 0;
}

@keyframes skeleton-loading {
  0% { background-color: #3a4b5b; }
  50% { background-color: #4a5c6d; }
  100% { background-color: #3a4b5b; }
}

/* Fallback */
.footer-fallback {
  text-align: center;
  padding: 2rem;
}
</style>
