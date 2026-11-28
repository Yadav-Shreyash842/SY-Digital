import { useState } from 'react'
import { MoreVertical, Eye, Pencil, Trash2 } from 'lucide-react'
import Dropdown from '../../ui/Dropdown'

export default function UserActionsDropdown({ user, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)

  const items = [
    { icon: Eye, label: 'View', onClick: () => onView?.(user) },
    { icon: Pencil, label: 'Edit', onClick: () => onEdit?.(user) },
    { icon: Trash2, label: 'Delete', onClick: () => onDelete?.(user), variant: 'danger' },
  ]

  return (
    <Dropdown
      isOpen={open}
      onClose={() => setOpen(false)}
      align="right"
      trigger={
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setOpen(!open) }}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-muted transition-colors hover:bg-[#F1F4F2] hover:text-[#111827] active:scale-95 md:h-8 md:w-8"
        >
          <MoreVertical strokeWidth={1.75} className="h-4 w-4" />
        </button>
      }
      items={items}
    />
  )
}
