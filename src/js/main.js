/**
• Formats a greeting message for the page.
• @param {string} name - The visitor or site name.
• @returns {string} The formatted greeting.
*/
export function formatGreeting(name) {
  return `Welcome to ${name.trim()}`;
}
/**
• Initializes page interactivity once the DOM is ready.
• @returns {void}
*/
export function init() {
  document.documentElement.dataset.jsReady = 'true';
}
if (typeof document !== 'undefined') {
  init();
}
