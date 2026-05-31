'use client'

import { useState } from 'react'
import { trpc } from '@/utils/trpc'
import styles from './CreateTask.module.scss'

export function CreateTask() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const utils = trpc.useUtils()

  const createTask = trpc.task.create.useMutation({
    onSuccess: () => {
      utils.task.getAll.invalidate()
      setTitle('')
      setDescription('')
    },
  })

  const handleSubmit = () => {
    createTask.mutate({ title, description })
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>New Task</h2>

      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="title">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="description">
            Description
          </label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task description (optional)"
            className={styles.input}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={!title.trim() || createTask.isPending}
          className={styles.button}
        >
          {createTask.isPending ? 'Creating...' : 'Create Task'}
        </button>
      </div>
    </div>
  )
}