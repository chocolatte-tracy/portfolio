// Helpers that decide whether a piece of content is finished enough to show.
// In development (npm run dev) unfinished pieces still appear, with a note,
// so you can see where they go. In the built site they are left out.

export const isDev = import.meta.env.DEV

export const hasText = (list) => Array.isArray(list) && list.length > 0

export const writingReady = (piece) => hasText(piece.paragraphs)
