<script setup lang="ts">
import CommonNavbar from './components/CommonNavbar.vue';
import CommonBanner from './components/CommonBanner.vue';
import CommonFooter from './components/CommonFooter.vue';

// For this demo, we'll use a single hardcoded project ID.
// In a real multi-site application, this might come from the URL or an environment variable.
const projectId = 'default_project';
</script>

<template>
  <div id="page-container">
    <CommonNavbar :project-id="projectId" />
    <main>
      <CommonBanner :project-id="projectId" />
      <!-- You can add other content here, like CommonContent modules -->
      <div class="placeholder-content">
        <h2>Page Content Goes Here</h2>
        <p>This area represents the unique content of a specific page, while the header, banner, and footer are reusable components loaded based on the project ID.</p>
      </div>
    </main>
    <CommonFooter :project-id="projectId" />
  </div>
</template>

<style>
/* Global style reset and basic layout */
body, html {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  background-color: #f4f7f6;
}

#page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

.placeholder-content {
  padding: 4rem 2rem;
  text-align: center;
  color: #333;
}
</style>
