'use client'

import { trpc } from '@/utils/trpc'
import styles from './TaskList.module.scss'
import { TaskItem } from '../TaskItem/TaskItem'

export function TaskList() {
  const { data: tasks, isLoading, isError } = trpc.task.getAll.useQuery()

  if (isLoading) {
    return <p className={styles.message}>Loading tasks...</p>
  }

  if (isError) {
    return <p className={styles.messageError}>Failed to load tasks.</p>
  }

  if (!tasks?.length) {
    return <p className={styles.message}>No tasks yet. Create one above!</p>
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Tasks</h2>

      <div className={styles.list}>
        {tasks.map((task) => (
					<TaskItem
							key={task.id}
							id={task.id}
							title={task.title}
							description={task.description}
					/>
        ))}
      </div>
    </div>
  )
}