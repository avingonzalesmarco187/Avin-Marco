import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { scrollToId } from '../lib/scroll'

type SectionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }

/** In-page anchor that glides to its section instead of jumping. */
export function SectionLink({ to, onClick, ...rest }: SectionLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    scrollToId(to)
  }
  return <a href={`#${to}`} onClick={handleClick} {...rest} />
}
