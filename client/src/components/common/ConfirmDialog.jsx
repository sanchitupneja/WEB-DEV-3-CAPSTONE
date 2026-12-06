import { AlertTriangle } from 'lucide-react'
import { cn } from '../../utils/cn'
import Modal from './Modal'

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  description = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <div className="flex justify-end gap-2.5">
          <button type="button" className="btn-secondary btn-sm" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className={cn('btn-sm', variant === 'danger' ? 'btn-danger' : 'btn-primary')}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Working…' : confirmLabel}
          </button>
        </div>
      }
    >
      <div className="flex gap-4">
        <span
          className={cn(
            'grid h-11 w-11 shrink-0 place-items-center rounded-full',
            variant === 'danger'
              ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400'
              : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300',
          )}
        >
          <AlertTriangle className="h-5 w-5" />
        </span>
        <p className="pt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-3 text-xs leading-5 text-slate-500 dark:bg-white/[0.03] dark:text-slate-400">
        This is a frontend demonstration. The decision is only reflected in this browser session until
        backend integration is complete.
      </div>
    </Modal>
  )
}
