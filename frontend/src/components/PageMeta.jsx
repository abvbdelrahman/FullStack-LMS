import { useEffect } from 'react'

const PageMeta = ({ title, description }) => {
  useEffect(() => {
    const base = 'KnowledgePulse LMS'
    document.title = title ? `${title} | ${base}` : base

    let meta = document.querySelector('meta[name="description"]')
    if (description) {
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
  }, [title, description])

  return null
}

export default PageMeta
