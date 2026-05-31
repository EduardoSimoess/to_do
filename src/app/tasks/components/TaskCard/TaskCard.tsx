'use client'

import { useState } from 'react'
import { trpc } from '@/utils/trpc'
import styles from './TaskCard.module.scss'

interface TaskCardProps {
  id: string
  title: string
  description?: string | null
}

export function TaskCard({ id, title, description }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const deleteTask = trpc.task.delete.useMutation()

  const handleComplete = () => {
    deleteTask.mutate({ id })
  }

  const handleEdit = () => {
    // será implementado posteriormente
  }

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
        <button
          className={styles.editButton}
          onClick={handleEdit}
        >
          Edit
        </button>

        <button
          className={styles.completeButton}
          onClick={handleComplete}
          disabled={deleteTask.isPending}
        >
          {deleteTask.isPending ? 'Completing...' : 'Complete'}
        </button>
      </div>
    </div>
  )
}