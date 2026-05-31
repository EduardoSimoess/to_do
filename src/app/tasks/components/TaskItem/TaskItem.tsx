'use client'

import { useState } from 'react'
import { TaskCard } from '../TaskCard/TaskCard'
import { EditTask } from '../EditTask/EditTask'

interface TaskItemProps {
  id: string
  title: string
  description?: string | null
}

export function TaskItem({ id, title, description }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)

  return isEditing ? (
    <EditTask
      id={id}
      initialTitle={title}
      initialDescription={description}
      onCancel={() => setIsEditing(false)}
      onSuccess={() => setIsEditing(false)}
    />
  ) : (
    <TaskCard
      id={id}
      title={title}
      description={description}
      onEdit={() => setIsEditing(true)}
    />
  )
}