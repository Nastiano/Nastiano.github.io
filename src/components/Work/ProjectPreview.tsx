import type { ProjectSlug } from '../../data/projects.ts'

interface ProjectPreviewProps {
  slug: ProjectSlug
  alt: string
  /** Column span on desktop, to pick a sensible `sizes` hint. */
  sizesDesktop?: number
  eager?: boolean
}

/**
 * Real screenshot of the deployed app, captured from its production build
 * (scripts/capture-previews.mjs). 16:10 WebP at 720 and 1200 px wide.
 */
export function ProjectPreview({ slug, alt, sizesDesktop = 6, eager = false }: ProjectPreviewProps) {
  const base = `${import.meta.env.BASE_URL}images/projects/${slug}-preview`
  const vw = Math.round((sizesDesktop / 12) * 100)
  return (
    <img
      src={`${base}.webp`}
      srcSet={`${base}-720.webp 720w, ${base}.webp 1200w`}
      sizes={`(min-width: 64rem) ${vw}vw, 100vw`}
      width={1200}
      height={750}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
