'use client'

import { trpc } from '@/utils/trpc'
import styles from './TaskCard.module.scss'
import { useState } from 'react'

interface TaskCardProps {
  id: string
  title: string
  description?: string | null
  onEdit: () => void
}

export function TaskCard({ id, title, description, onEdit }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const utils = trpc.useUtils()

  const deleteTask = trpc.task.delete.useMutation({
    onSuccess: (_, { id }) => {
      utils.task.getAll.setData(undefined, (old) => {
        if (!old) return old
        return old.filter((task) => task.id !== id)
      })
    },
  })

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>

        {description && (
          <button
            className={styles.collapseButton}
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
          >
            {isExpanded ? '▲' : '▼'}
          </button>
        )}
      </div>

      {description && isExpanded && (
        <p className={styles.description}>{description}</p>
      )}

      <div className={styles.actions}>
        <button className={styles.editButton} onClick={onEdit}>
          Edit
        </button>

        <button
          className={styles.completeButton}
          onClick={() => deleteTask.mutate({ id })}
          disabled={deleteTask.isPending}
        >
          {deleteTask.isPending ? 'Completing...' : 'Complete'}
        </button>
      </div>
    </div>
  )
}