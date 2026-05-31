import { db } from '@/server/db'

export const taskRepository = {
  findAll: () => {
    return db.task.findMany({
      orderBy: { createdAt: 'desc' },
    })
  },

  findById: (id: string) => {
    return db.task.findUnique({
      where: { id },
    })
  },

  create: (data: { title: string; description?: string }) => {
    return db.task.create({
      data,
    })
  },

  update: (id: string, data: { title?: string; description?: string }) => {
    return db.task.update({
      where: { id },
      data,
    })
  },

  delete: (id: string) => {
    return db.task.delete({
      where: { id },
    })
  },
}