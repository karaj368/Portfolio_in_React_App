import { useEffect } from 'react'

/** Keeps the document title and meta description in sync with the active page. */
export default function PageMeta({ title, description }) {
  useEffect(() => {
    if (title) document.title = title

    if (description) {
      const tag = document.querySelector('meta[name="description"]')
      if (tag) tag.setAttribute('content', description)
    }
  }, [title, description])

  return null
}
