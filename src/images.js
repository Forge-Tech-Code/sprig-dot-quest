/**
 * URLs for files in public/. `base` is './' (see vite.config.js), so every
 * path is document-relative, and pages below the root need '../' in front.
 * Pass the page's depth; never write a root-relative '/rooms/…'.
 */
export const prefix = (depth = 0) => (depth === 0 ? './' : '../'.repeat(depth))
export const asset = (path, depth = 0) => `${prefix(depth)}${path}`

