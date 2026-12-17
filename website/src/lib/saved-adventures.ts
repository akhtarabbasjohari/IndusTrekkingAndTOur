export const SAVED_PREFIX = 'indus-saved-adventure:';
export const SAVED_EVENT = 'indus:saved-adventures';
export function savedKeys(): string[] {
  return Object.keys(localStorage).filter(key => key.startsWith(SAVED_PREFIX) && localStorage.getItem(key) === 'yes');
}
export function notifySaved(){ window.dispatchEvent(new Event(SAVED_EVENT)); }
