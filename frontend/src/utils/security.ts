// frontend/src/utils/security.ts

/**
 * Disables common developer console shortcuts and right-clicking.
 * This is a deterrent, not a foolproof security measure.
 */
function disableDevTools() {
  // Disable right-click context menu
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
      (e.ctrlKey && e.key.toUpperCase() === 'U')
    ) {
      e.preventDefault();
    }
  });

  // A more advanced check: detect if dev tools are opened by checking window resize.
  // This is not perfect but can deter casual attempts.
  const threshold = 160; // Height/width difference threshold
  let devtools_opened = false;
  
  function detectDevTools() {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;

      if (widthThreshold || heightThreshold) {
          // Action to take when dev tools are opened
          // For example, redirect or blank the page
          if (!devtools_opened) {
            // document.body.innerHTML = 'Developer tools are not allowed.';
            console.log("Developer tools detected.");
            devtools_opened = true;
          }
      } else {
        devtools_opened = false;
      }
  }

  // Check periodically
  // setInterval(detectDevTools, 1000);
}

/**
 * Applies CSS to the body to prevent text selection.
 */
function disableContentCopy() {
    const style = document.createElement('style');
    style.innerHTML = `
      body, html {
        -webkit-user-select: none; /* Safari */
        -ms-user-select: none; /* IE 10 and IE 11 */
        user-select: none; /* Standard syntax */
      }
    `;
    document.head.appendChild(style);
}

/**
 * Initializes all security measures for the application.
 * Call this function once in your main entry file (e.g., main.ts).
 * 
 * @param {object} options - Configuration for security features.
 * @param {boolean} options.disableDevTools - Whether to disable dev tools. Defaults to true.
 * @param {boolean} options.disableContentCopy - Whether to disable content copying. Defaults to true.
 */
export function initializeSecurity(options = { disableDevTools: true, disableContentCopy: true }) {
  // Only run in production environment
  if (import.meta.env.PROD) {
    if (options.disableDevTools) {
      disableDevTools();
    }
    if (options.disableContentCopy) {
      disableContentCopy();
    }
  } else {
    console.log('Security features are disabled in development mode.');
  }
}
