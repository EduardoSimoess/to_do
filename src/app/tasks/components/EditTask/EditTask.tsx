'use client'

import { useState } from 'react'
import { trpc } from '@/utils/trpc'
import styles from './EditTask.module.scss'

interface EditTaskProps {
  id: string
  initialTitle: string
  initialDescription?: string | null
  onCancel: () => void
  onSuccess: () => void
}

export function EditTask({
  id,
  initialTitle,
  initialDescription,
  onCancel,
  onSuccess,
}: EditTaskProps) {
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription ?? '')

  const utils = trpc.useUtils()

  const updateTask = trpc.task.update.useMutation({
    onSuccess: (updatedTask) => {
      utils.task.getAll.setData(undefined, (old) => {
        if (!old) return old
        return old.map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        )
      })
      onSuccess()
    },
  })

  const isUnchanged =
    title === initialTitle && description === (initialDescription ?? '')

  const isSaveDisabled = !title.trim() || isUnchanged || updateTask.isPending

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`title-${id}`}>
            Title
          </label>
          <input
            id={`title-${id}`}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={`description-${id}`}>
            Description
          </label>
          <input
            id={`description-${id}`}
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task description (optional)"
            className={styles.input}
          />
        </div>

        <div className={styles.actions}>
          <button
            className={styles.cancelButton}
            onClick={onCancel}
            disabled={updateTask.isPending}
          >
            Cancel
          </button>

          <button
            className={styles.saveButton}
            onClick={() => updateTask.mutate({ id, title, description })}
            disabled={isSaveDisabled}
          >
            {updateTask.isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}