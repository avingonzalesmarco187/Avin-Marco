import { cn } from '../lib/cn'

type AvatarProps = { initials: string; name: string; photoUrl?: string; className?: string }

/** Profile photo in a clay frame, or a clean initials badge when no photo is set. */
export function Avatar({ initials, name, photoUrl, className }: AvatarProps) {
  return (
    <div className={cn('clay-sm aspect-square rounded-full p-2', className)}>
      {photoUrl ? (
        <img src={photoUrl} alt={name} className="size-full rounded-full object-cover" />
      ) : (
        <div
          aria-hidden
          className="clay-violet grid size-full place-items-center rounded-full font-display text-4xl font-bold tracking-wide text-on-accent sm:text-5xl"
        >
          {initials}
        </div>
      )}
    </div>
  )
}
