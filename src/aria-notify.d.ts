// https://developer.mozilla.org/en-US/docs/Web/API/Element/ariaNotify
type AriaNotificationOptions = {
  // same as aria-live="assertive" and aria-live="polite".
  priority?: 'normal' | 'high';
};

interface Element {
  ariaNotify(announcement: string, options?: AriaNotificationOptions): void;
}
interface Document {
  ariaNotify(announcement: string, options?: AriaNotificationOptions): void;
}

declare module '@github/arianotify-polyfill';
