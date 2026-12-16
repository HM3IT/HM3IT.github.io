import { writable } from 'svelte/store';

// Null follows the operating-system preference; a toggle lasts across routes.
export const motionOverride = writable<boolean | null>(null);
