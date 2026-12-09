import { isDev } from '../ready.js'

// Shows a dashed note in development only, where a piece of content is still missing.
// In the built site it renders nothing.
export default function Draft({ children }) {
  if (!isDev) return null
  return <p className="draft-note">To write: {children}</p>
}
