import { useState } from 'react'
import { MoreHorizontal, Eye, Pencil, Copy, CheckCircle, XCircle, Trash2 } from 'lucide-react'
import Dropdown from '../../ui/Dropdown'

export default function ProjectActionsDropdown({ project, onView, onEdit, onDuplicate, onToggleStatus, onDelete }) {
  const [open, setOpen] = useState(false)

  const items = [
    { icon: Eye, label: 'View', onClick: () => onView?.(project) },
    { icon: Pencil, label: 'Edit', onClick: () => onEdit?.(project) },
    { icon: Copy, label: 'Duplicate', onClick: () => onDuplicate?.(project) },
    {
      icon: project.status === 'published' ? XCircle : CheckCircle,
      label: project.status === 'published' ? 'Unpublish' : 'Publish',
      onClick: () => onToggleStatus?.(project),
    },
    { icon: Trash2, label: 'Delete', onClick: () => onDelete?.(project), variant: 'danger' },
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
          className="flex h-10 w-10 items-center justify-center rounded-btn border border-border text-text-muted transition-all hover:bg-[#F6F7F5] hover:text-[#111827] active:scale-95 md:h-8 md:w-8"
        >
          <MoreHorizontal strokeWidth={1.75} className="h-4 w-4" />
        </button>
      }
      items={items.map((item) => ({
        ...item,
        icon: item.icon,
        onClick: () => item.onClick(),
      }))}
    />
  )
}
