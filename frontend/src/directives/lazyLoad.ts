// frontend/src/directives/lazyLoad.ts
import type { Directive, DirectiveBinding } from 'vue';

const observer = new IntersectionObserver(
  (entries, self) => {
    entries.forEach(entry => {
      // If the element is intersecting the viewport
      if (entry.isIntersecting) {
        const el = entry.target as HTMLImageElement | HTMLAudioElement;
        
        // Load the resource
        if (el.dataset.src) {
            el.src = el.dataset.src;
        }

        // For elements like <source> inside <video> or <audio>
        const sourceEl = el.querySelector('source');
        if (sourceEl && sourceEl.dataset.src) {
            sourceEl.src = sourceEl.dataset.src;
            el.load(); // Reload the media element to apply the new source
        }

        // Once loaded, stop observing the element
        el.removeAttribute('data-src');
        if(sourceEl) sourceEl.removeAttribute('data-src');
        self.unobserve(el);

        // Optional: add a class to indicate the resource is loaded
        el.classList.add('is-loaded');
      }
    });
  },
  {
    rootMargin: '0px',
    threshold: 0.1, // Start loading when 10% of the item is visible
  }
);

export const lazyLoadDirective: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    // The value passed to the directive should be the source URL
    const src = binding.value;
    if (!src) {
        console.error('v-lazy-load requires a source URL passed as its value.');
        return;
    }

    // Set the src to a data attribute
    el.dataset.src = src;

    // Start observing the element
    observer.observe(el);
  },
  // When the component is unmounted, stop observing the element
  unmounted(el: HTMLElement) {
    observer.unobserve(el);
  },
};
