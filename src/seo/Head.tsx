import { useEffect } from 'react'
import { applyHead, type PageMeta } from './meta.ts'

/** Keeps <head> in sync with the current page after client-side navigation. */
export function Head({ meta }: { meta: PageMeta }) {
  useEffect(() => {
    applyHead(meta)
  }, [meta])
  return null
}
