<script setup lang="ts">
import { useConfig } from '@/composables/useConfig';
import type { NavbarConfig } from '@/types/config';

// The projectId is passed as a prop to make the component reusable
const props = defineProps<{
  projectId: string;
}>();

const { config, isLoading, isError } = useConfig<NavbarConfig>(props.projectId, 'CommonNavbar');
</script>

<template>
  <!-- Loading State: Skeleton -->
  <nav v-if="isLoading" class="navbar-skeleton">
    <div class="skeleton-logo"></div>
    <div class="skeleton-links">
      <div class="skeleton-link"></div>
      <div class="skeleton-link"></div>
      <div class="skeleton-link"></div>
    </div>
  </nav>

  <!-- Error or No Config State: Fallback -->
  <nav v-else-if="isError || !config" class="navbar-fallback">
    <a href="/" class="fallback-logo">MyWebsite</a>
    <div class="fallback-links">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </div>
  </nav>

  <!-- Success State: Render with loaded config -->
  <nav 
    v-else 
    class="navbar"
    :style="{ 
      backgroundColor: config.backgroundColor,
      position: config.isSticky ? 'sticky' : 'relative'
    }"
  >
    <a href="/" class="logo">
      <img :src="config.logo.url" :alt="config.logo.alt || 'Logo'" :style="{ width: config.logo.width, height: config.logo.height }">
    </a>
    <div class="nav-links">
      <a
        v-for="(link, index) in config.navLinks"
        :key="index"
        :href="link.url"
        :target="link.target || '_self'"
        :style="{ color: link.color }"
        class="nav-link"
      >{{ link.text }}</a>
    </div>
  </nav>
</template>

<style scoped>
.navbar, .navbar-fallback, .navbar-skeleton {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  top: 0;
  z-index: 1000;
  width: 100%;
  box-sizing: border-box;
}

.logo img {
  height: 40px;
  object-fit: contain;
}

.nav-links, .fallback-links {
  display: flex;
  gap: 1.5rem;
}

.nav-link, .fallback-links a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #007bff;
}

/* Skeleton Styles */
@keyframes skeleton-loading {
  0% { background-color: #e0e0e0; }
  50% { background-color: #f0f0f0; }
  100% { background-color: #e0e0e0; }
}

.navbar-skeleton {
  background-color: #fff;
}

.skeleton-logo, .skeleton-link {
  animation: skeleton-loading 1.5s infinite ease-in-out;
  border-radius: 4px;
}

.skeleton-logo {
  width: 120px;
  height: 40px;
}

.skeleton-links {
  display: flex;
  gap: 1.5rem;
}

.skeleton-link {
  width: 70px;
  height: 24px;
}

/* Fallback Styles */
.navbar-fallback {
  background-color: #333;
}
.fallback-logo, .fallback-links a {
  color: #fff;
  text-decoration: none;
}
</style>
