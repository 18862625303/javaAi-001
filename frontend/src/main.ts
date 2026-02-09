import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { initializeSecurity } from './utils/security'
import { lazyLoadDirective } from './directives/lazyLoad'

// Initialize security features for the application
initializeSecurity();

const app = createApp(App);

// Register global directives
app.directive('lazy-load', lazyLoadDirective);

app.mount('#app');
