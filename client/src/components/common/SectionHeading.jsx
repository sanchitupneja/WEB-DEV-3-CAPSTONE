import { cn } from '../../utils/cn'

export default function SectionHeading({ eyebrow, title, description, align = 'left', className }) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-balance font-display text-2xl font-bold tracking-[-0.03em] text-slate-900 sm:text-3xl lg:text-[36px] lg:leading-[1.15] dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base dark:text-slate-400">{description}</p>
      )}
    </div>
  )
}
