/** Goes to the homepage and puts the cursor in the health search box. */
export function openHomeSearch(onNavigate) {
  onNavigate('/');
  setTimeout(() => document.querySelector('#home input')?.focus({ preventScroll: true }), 120);
}
